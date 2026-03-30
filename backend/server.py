from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models for Campaign Simulator
class CampaignInputs(BaseModel):
    audience_size: int
    channel: str  # "Push", "Email", "SMS"
    frequency: int  # per week
    ctr: float  # percentage
    conversion_rate: float  # percentage
    aov: float  # Average Order Value in ₹

class CampaignOutputs(BaseModel):
    clicks: int
    conversions: int
    revenue: float
    cost: float
    roi: float

class CampaignInsight(BaseModel):
    type: str  # "warning", "success", "info"
    message: str
    priority: int

class Scenario(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    inputs: CampaignInputs
    outputs: CampaignOutputs
    insights: List[CampaignInsight]
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ScenarioCreate(BaseModel):
    name: str
    inputs: CampaignInputs
    outputs: CampaignOutputs
    insights: List[CampaignInsight]


# Calculation Logic
def calculate_campaign_metrics(inputs: CampaignInputs):
    # Step 1: Base Metrics (per campaign send)
    clicks_per_send = inputs.audience_size * (inputs.ctr / 100)
    conversions_per_send = clicks_per_send * (inputs.conversion_rate / 100)
    revenue_per_send = conversions_per_send * inputs.aov
    
    # Step 2: Apply Frequency (total campaign impact)
    total_clicks = int(clicks_per_send * inputs.frequency)
    total_conversions = int(conversions_per_send * inputs.frequency)
    total_revenue = revenue_per_send * inputs.frequency
    
    # Step 3: Cost (already correct)
    cost_per_message = {
        "Push": 0.02,
        "Email": 0.10,
        "SMS": 0.25
    }
    cost = inputs.audience_size * cost_per_message.get(inputs.channel, 0.02) * inputs.frequency
    
    # Step 4: ROI (based on total values)
    roi = ((total_revenue - cost) / cost * 100) if cost > 0 else 0
    
    # Generate insights using total values
    insights = generate_insights(inputs, total_clicks, total_conversions, total_revenue, cost, roi)
    
    return CampaignOutputs(
        clicks=total_clicks,
        conversions=total_conversions,
        revenue=round(total_revenue, 2),
        cost=round(cost, 2),
        roi=round(roi, 2)
    ), insights

def generate_insights(inputs: CampaignInputs, total_clicks: int, total_conversions: int, total_revenue: float, cost: float, roi: float) -> List[CampaignInsight]:
    insights = []
    
    # Low Conversion Rate
    if inputs.conversion_rate < 2:
        insights.append(CampaignInsight(
            type="warning",
            message="Your biggest growth lever is improving conversion rate, not CTR.",
            priority=1
        ))
    
    # Low CTR
    if inputs.ctr < 2:
        insights.append(CampaignInsight(
            type="warning",
            message="Your campaign reach is underperforming — focus on improving click-through rates.",
            priority=2
        ))
    
    # High Frequency
    if inputs.frequency > 5:
        insights.append(CampaignInsight(
            type="info",
            message="Increasing frequency further may lead to diminishing returns and user fatigue.",
            priority=3
        ))
    
    # Revenue Opportunity (using total values)
    clicks_per_send = inputs.audience_size * (inputs.ctr / 100)
    improved_cr_conversions_per_send = clicks_per_send * ((inputs.conversion_rate + 0.5) / 100)
    improved_cr_revenue = (improved_cr_conversions_per_send * inputs.aov) * inputs.frequency
    additional_revenue = improved_cr_revenue - total_revenue
    if additional_revenue > 0:
        insights.append(CampaignInsight(
            type="success",
            message=f"A small improvement in conversion rate could unlock +₹{round(additional_revenue):,} additional revenue.",
            priority=4
        ))
    
    # Cost Efficiency
    if roi < 20 and cost > total_revenue * 0.5:
        insights.append(CampaignInsight(
            type="warning",
            message="This campaign is cost-heavy with limited returns. Consider switching channels.",
            priority=2
        ))
    
    # Strong Performance
    if roi > 100:
        insights.append(CampaignInsight(
            type="success",
            message="This campaign is highly profitable. Consider scaling carefully.",
            priority=1
        ))
    
    # Sort by priority
    insights.sort(key=lambda x: x.priority)
    
    # Return top 3 insights
    return insights[:3]


# API Routes
@api_router.get("/")
async def root():
    return {"message": "RevLift API v1.0"}

@api_router.post("/calculate")
async def calculate_campaign(inputs: CampaignInputs):
    outputs, insights = calculate_campaign_metrics(inputs)
    return {
        "outputs": outputs,
        "insights": insights
    }

@api_router.post("/scenarios", response_model=Scenario)
async def create_scenario(scenario_data: ScenarioCreate):
    scenario = Scenario(**scenario_data.model_dump())
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = scenario.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.scenarios.insert_one(doc)
    return scenario

@api_router.get("/scenarios", response_model=List[Scenario])
async def get_scenarios():
    scenarios = await db.scenarios.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for scenario in scenarios:
        if isinstance(scenario['created_at'], str):
            scenario['created_at'] = datetime.fromisoformat(scenario['created_at'])
    
    return scenarios

@api_router.get("/scenarios/{scenario_id}", response_model=Scenario)
async def get_scenario(scenario_id: str):
    scenario = await db.scenarios.find_one({"id": scenario_id}, {"_id": 0})
    
    if not scenario:
        raise HTTPException(status_code=404, detail="Scenario not found")
    
    if isinstance(scenario['created_at'], str):
        scenario['created_at'] = datetime.fromisoformat(scenario['created_at'])
    
    return scenario

@api_router.delete("/scenarios/{scenario_id}")
async def delete_scenario(scenario_id: str):
    result = await db.scenarios.delete_one({"id": scenario_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Scenario not found")
    
    return {"message": "Scenario deleted successfully"}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
