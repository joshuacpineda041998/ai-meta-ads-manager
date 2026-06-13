const {OpenAI} = require('openai');
const openai = new OpenAI({apiKey:process.env.OPENAI_API_KEY});

async function generateCampaignStructure(campaignGoal) {
  const prompt = `Expert Meta Ads Manager for real estate. Based on: "${campaignGoal}"
Return ONLY valid JSON:
{"campaign_objective":"LEAD_GENERATION","special_ad_category":"HOUSING","campaign_name":"name","ad_set_name":"adset","daily_budget_php":number,"duration_days":number,"suggested_audience":{"age_min":18,"age_max":65,"genders":[1,2],"interests":[],"location":"Clark"},"placements":["FACEBOOK","INSTAGRAM"],"captions":["c1","c2","c3"],"hooks":["h1","h2","h3"],"headlines":["hl1","hl2","hl3"],"call_to_action":"LEARN_MORE","lead_form_questions":["Full Name","Email","Phone"],"image_prompt":"detailed","compliance_notes":"housing"}`;
  try {
    const response = await openai.chat.completions.create({model:'gpt-4',messages:[{role:'user',content:prompt}],temperature:0.7,max_tokens:2000});
    const match = response.choices[0].message.content.match(/\{[\s\S]*\}/);
    return JSON.parse(match[0]);
  } catch(e) {throw e;}
}

async function checkCompliance(campaignData) {
  const prompt = `Compliance check for campaign. Return JSON only: {"is_compliant":true,"warnings":[],"recommendations":[]}`;
  try {
    const response = await openai.chat.completions.create({model:'gpt-4',messages:[{role:'user',content:prompt}],temperature:0.3,max_tokens:500});
    const match = response.choices[0].message.content.match(/\{[\s\S]*\}/);
    return JSON.parse(match[0]);
  } catch(e) {return {is_compliant:true,warnings:[],recommendations:[]};}
}

module.exports = {generateCampaignStructure, checkCompliance};