import requests
import sys
import json
from datetime import datetime

class RevLiftAPITester:
    def __init__(self, base_url="https://roi-simulator-2.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.created_scenarios = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_calculate_campaign(self):
        """Test campaign calculation endpoint"""
        demo_inputs = {
            "audience_size": 50000,
            "channel": "Push",
            "frequency": 2,
            "ctr": 3.5,
            "conversion_rate": 1.2,
            "aov": 1500
        }
        
        success, response = self.run_test(
            "Calculate Campaign",
            "POST",
            "calculate",
            200,
            data=demo_inputs
        )
        
        if success:
            # Verify calculation accuracy
            outputs = response.get('outputs', {})
            insights = response.get('insights', [])
            
            # Expected calculations
            expected_clicks = int(50000 * (3.5 / 100))  # 1750
            expected_conversions = int(1750 * (1.2 / 100))  # 21
            expected_revenue = 21 * 1500  # 31500
            expected_cost = 50000 * 0.02 * 2  # 2000 (Push channel cost)
            expected_roi = ((31500 - 2000) / 2000 * 100)  # 1475%
            
            print(f"   Expected: clicks={expected_clicks}, conversions={expected_conversions}")
            print(f"   Expected: revenue={expected_revenue}, cost={expected_cost}, roi={expected_roi}")
            print(f"   Actual: clicks={outputs.get('clicks')}, conversions={outputs.get('conversions')}")
            print(f"   Actual: revenue={outputs.get('revenue')}, cost={outputs.get('cost')}, roi={outputs.get('roi')}")
            
            # Verify calculations are approximately correct
            if (abs(outputs.get('clicks', 0) - expected_clicks) <= 1 and
                abs(outputs.get('conversions', 0) - expected_conversions) <= 1 and
                abs(outputs.get('revenue', 0) - expected_revenue) <= 100 and
                abs(outputs.get('cost', 0) - expected_cost) <= 10):
                print("✅ Calculation accuracy verified")
                return True, response
            else:
                print("❌ Calculation accuracy failed")
                return False, response
        
        return success, response

    def test_create_scenario(self):
        """Test creating a scenario"""
        scenario_data = {
            "name": f"Test Scenario {datetime.now().strftime('%H%M%S')}",
            "inputs": {
                "audience_size": 25000,
                "channel": "Email",
                "frequency": 3,
                "ctr": 2.8,
                "conversion_rate": 1.5,
                "aov": 1200
            },
            "outputs": {
                "clicks": 700,
                "conversions": 11,
                "revenue": 13200,
                "cost": 750,
                "roi": 1660
            },
            "insights": [
                {
                    "type": "warning",
                    "message": "Test insight message",
                    "priority": 1
                }
            ]
        }
        
        success, response = self.run_test(
            "Create Scenario",
            "POST",
            "scenarios",
            200,
            data=scenario_data
        )
        
        if success and 'id' in response:
            self.created_scenarios.append(response['id'])
            print(f"   Created scenario with ID: {response['id']}")
        
        return success, response

    def test_get_scenarios(self):
        """Test getting all scenarios"""
        return self.run_test("Get All Scenarios", "GET", "scenarios", 200)

    def test_get_single_scenario(self):
        """Test getting a single scenario"""
        if not self.created_scenarios:
            print("⚠️  No scenarios created yet, skipping single scenario test")
            return True, {}
        
        scenario_id = self.created_scenarios[0]
        return self.run_test(
            f"Get Scenario {scenario_id}",
            "GET",
            f"scenarios/{scenario_id}",
            200
        )

    def test_delete_scenario(self):
        """Test deleting a scenario"""
        if not self.created_scenarios:
            print("⚠️  No scenarios created yet, skipping delete test")
            return True, {}
        
        scenario_id = self.created_scenarios[0]
        success, response = self.run_test(
            f"Delete Scenario {scenario_id}",
            "DELETE",
            f"scenarios/{scenario_id}",
            200
        )
        
        if success:
            self.created_scenarios.remove(scenario_id)
        
        return success, response

    def test_channel_calculations(self):
        """Test calculations for different channels"""
        channels = ["Push", "Email", "SMS"]
        channel_costs = {"Push": 0.02, "Email": 0.10, "SMS": 0.25}
        
        for channel in channels:
            inputs = {
                "audience_size": 10000,
                "channel": channel,
                "frequency": 1,
                "ctr": 2.0,
                "conversion_rate": 1.0,
                "aov": 1000
            }
            
            success, response = self.run_test(
                f"Calculate {channel} Channel",
                "POST",
                "calculate",
                200,
                data=inputs
            )
            
            if success:
                outputs = response.get('outputs', {})
                expected_cost = 10000 * channel_costs[channel] * 1
                actual_cost = outputs.get('cost', 0)
                
                if abs(actual_cost - expected_cost) <= 1:
                    print(f"✅ {channel} channel cost calculation correct")
                else:
                    print(f"❌ {channel} channel cost calculation incorrect: expected {expected_cost}, got {actual_cost}")
                    return False, response
        
        return True, {}

def main():
    print("🚀 Starting RevLift API Testing...")
    print("=" * 50)
    
    tester = RevLiftAPITester()
    
    # Test sequence
    tests = [
        tester.test_root_endpoint,
        tester.test_calculate_campaign,
        tester.test_channel_calculations,
        tester.test_create_scenario,
        tester.test_get_scenarios,
        tester.test_get_single_scenario,
        tester.test_delete_scenario,
    ]
    
    for test in tests:
        try:
            test()
        except Exception as e:
            print(f"❌ Test failed with exception: {str(e)}")
            tester.tests_run += 1
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed!")
        return 0
    else:
        print("⚠️  Some tests failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())