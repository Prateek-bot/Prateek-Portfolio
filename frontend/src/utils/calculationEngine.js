// Centralized calculation engine - Single Source of Truth
export const calculateCampaignMetrics = (inputs) => {
  // Step 1: Base metrics per send
  const clicks_per_send = inputs.audience_size * (inputs.ctr / 100);
  const conversions_per_send = clicks_per_send * (inputs.conversion_rate / 100);
  const revenue_per_send = conversions_per_send * inputs.aov;

  // Step 2: Apply frequency for totals
  const total_clicks = Math.floor(clicks_per_send * inputs.frequency);
  const total_conversions = Math.floor(conversions_per_send * inputs.frequency);
  const total_revenue = revenue_per_send * inputs.frequency;

  // Step 3: Cost calculation
  const cost_per_message = {
    Push: 0.02,
    Email: 0.10,
    SMS: 0.25,
  };
  const total_cost = inputs.audience_size * cost_per_message[inputs.channel] * inputs.frequency;

  // Step 4: ROI
  const roi = total_cost > 0 ? ((total_revenue - total_cost) / total_cost) * 100 : 0;

  // Step 5: Marginal gains (using totals)
  const improved_ctr_clicks = inputs.audience_size * ((inputs.ctr + 1) / 100) * inputs.frequency;
  const improved_ctr_conversions = improved_ctr_clicks * (inputs.conversion_rate / 100);
  const improved_ctr_revenue = improved_ctr_conversions * inputs.aov;
  const ctr_gain = improved_ctr_revenue - total_revenue;

  const improved_cr_conversions = total_clicks * ((inputs.conversion_rate + 0.5) / 100);
  const improved_cr_revenue = improved_cr_conversions * inputs.aov;
  const cr_gain = improved_cr_revenue - total_revenue;

  const improved_aov_revenue = total_conversions * (inputs.aov + 100);
  const aov_gain = improved_aov_revenue - total_revenue;

  // Determine best lever
  const levers = [
    { name: 'CTR', gain: ctr_gain, change: '+1%' },
    { name: 'Conversion Rate', gain: cr_gain, change: '+0.5%' },
    { name: 'AOV', gain: aov_gain, change: '+₹100' },
  ];
  const bestLever = levers.reduce((max, lever) => lever.gain > max.gain ? lever : max);

  // Step 6: Channel comparison (all channels with same inputs)
  const channelComparison = ['Push', 'Email', 'SMS'].map((channel) => {
    const channel_cost = inputs.audience_size * cost_per_message[channel] * inputs.frequency;
    const channel_roi = total_cost > 0 ? ((total_revenue - channel_cost) / channel_cost) * 100 : 0;
    return {
      channel,
      cost: Math.round(channel_cost),
      revenue: Math.round(total_revenue),
      roi: Math.round(channel_roi * 10) / 10,
    };
  });
  const bestChannel = [...channelComparison].sort((a, b) => b.roi - a.roi)[0];

  return {
    // Core metrics (TOTALS)
    total_clicks,
    total_conversions,
    total_revenue: Math.round(total_revenue),
    total_cost: Math.round(total_cost),
    roi: Math.round(roi * 10) / 10,
    
    // Marginal gains
    marginalGains: {
      ctr: Math.round(ctr_gain),
      conversion: Math.round(cr_gain),
      aov: Math.round(aov_gain),
      bestLever,
    },
    
    // Channel comparison
    channelComparison,
    bestChannel,
    
    // Funnel data
    funnelData: [
      { stage: 'Audience', value: inputs.audience_size * inputs.frequency, percentage: 100 },
      { stage: 'Clicks', value: total_clicks, percentage: ((total_clicks / (inputs.audience_size * inputs.frequency)) * 100).toFixed(2) },
      { stage: 'Conversions', value: total_conversions, percentage: ((total_conversions / (inputs.audience_size * inputs.frequency)) * 100).toFixed(3) },
      { stage: 'Revenue', value: Math.round(total_revenue), percentage: null },
    ],
  };
};

// Generate insights based on metrics and inputs
export const generateInsights = (inputs, metrics) => {
  const insights = [];

  // Low Conversion Rate
  if (inputs.conversion_rate < 2) {
    insights.push({
      type: 'warning',
      priority: 'High Impact',
      title: 'Low Conversion Efficiency',
      message: 'Your biggest growth lever is improving conversion rate, not CTR.',
      explanation: 'Users are clicking but not completing purchases.',
      action: 'Optimize landing page or improve offer clarity.',
    });
  }

  // Low CTR
  if (inputs.ctr < 2) {
    insights.push({
      type: 'warning',
      priority: 'High Impact',
      title: 'Underperforming Engagement',
      message: 'Your campaign reach is underperforming — focus on improving click-through rates.',
      explanation: 'Message not compelling enough to drive clicks.',
      action: 'Test different creatives or targeting strategies.',
    });
  }

  // High Frequency
  if (inputs.frequency > 5) {
    insights.push({
      type: 'info',
      priority: 'Medium Impact',
      title: 'Frequency Fatigue Risk',
      message: 'Increasing frequency further may lead to diminishing returns and user fatigue.',
      explanation: 'Too many messages can annoy users and reduce effectiveness.',
      action: 'Consider reducing frequency or improving message relevance.',
    });
  }

  // Revenue Opportunity
  const additionalRevenue = metrics.marginalGains.conversion;
  if (additionalRevenue > 0) {
    insights.push({
      type: 'success',
      priority: 'High Impact',
      title: 'Revenue Opportunity',
      message: `A small improvement in conversion rate could unlock +₹${additionalRevenue.toLocaleString()} additional revenue.`,
      explanation: 'Small optimization can have significant impact.',
      action: 'Focus on conversion optimization initiatives.',
    });
  }

  // Cost Efficiency
  if (metrics.roi < 20 && metrics.total_cost > metrics.total_revenue * 0.5) {
    insights.push({
      type: 'warning',
      priority: 'High Impact',
      title: 'Cost-Heavy Campaign',
      message: 'This campaign is cost-heavy with limited returns. Consider switching channels.',
      explanation: 'Current ROI is below healthy threshold.',
      action: `Try ${metrics.bestChannel.channel} for ${metrics.bestChannel.roi.toFixed(0)}% ROI.`,
    });
  }

  // Strong Performance
  if (metrics.roi > 100) {
    insights.push({
      type: 'success',
      priority: 'Low Impact',
      title: 'Highly Profitable Campaign',
      message: 'This campaign is highly profitable. Consider scaling carefully.',
      explanation: 'Current parameters show strong ROI.',
      action: 'Test scaling audience size while monitoring performance.',
    });
  }

  // Sort by priority and return top 3
  const priorityOrder = { 'High Impact': 1, 'Medium Impact': 2, 'Low Impact': 3 };
  insights.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  
  return insights.slice(0, 3);
};

// Get quick recommendation based on best lever
export const getQuickRecommendation = (metrics, inputs) => {
  const { bestLever } = metrics.marginalGains;
  
  const recommendations = {
    'CTR': 'Focus on improving click-through rates through better targeting and creative',
    'Conversion Rate': 'Focus on improving conversion rate for maximum ROI impact',
    'AOV': 'Focus on increasing average order value through upselling or bundling',
  };
  
  return recommendations[bestLever.name] || 'Optimize your campaign parameters for better ROI';
};
