const axios = require('axios');
const API = 'https://graph.facebook.com/v18.0';
const TOKEN = process.env.META_ACCESS_TOKEN;
const ACCOUNT = process.env.META_AD_ACCOUNT_ID;
const PAGE = process.env.META_PAGE_ID;

async function createCampaign(data) {
  const res = await axios.post(`${API}/${ACCOUNT}/campaigns`,{name:data.campaign_name,objective:data.campaign_objective,status:'PAUSED',special_ad_category:'HOUSING'},{params:{access_token:TOKEN}});
  return res.data;
}

async function createAdSet(campaignId,data) {
  const budget = Math.round(data.daily_budget_php*100);
  const res = await axios.post(`${API}/${ACCOUNT}/adsets`,{name:data.ad_set_name,campaign_id:campaignId,daily_budget:budget,billing_event:'IMPRESSIONS',optimization_goal:'LEAD_GENERATION',status:'PAUSED',targeting:{geo_locations:{regions:[{key:data.suggested_audience?.location||'Clark'}]},age_min:data.suggested_audience?.age_min||18,age_max:data.suggested_audience?.age_max||65,genders:[1,2]},placement:data.placements||['FACEBOOK','INSTAGRAM']},{params:{access_token:TOKEN}});
  return res.data;
}

async function createCreative(data) {
  const res = await axios.post(`${API}/${ACCOUNT}/adcreatives`,{name:data.name||'Creative',object_story_spec:{page_id:PAGE,link_data:{message:data.caption,headline:data.headline,picture:data.image_url||'https://via.placeholder.com/1200x628',call_to_action:{type:'LEARN_MORE',value:{link:'https://phirstpark.com'}}}}},{params:{access_token:TOKEN}});
  return res.data;
}

async function createAd(adsetId,creativeId,data) {
  const res = await axios.post(`${API}/${ACCOUNT}/ads`,{name:data.ad_name||'Ad',adset_id:adsetId,creative:{creative_id:creativeId},status:'PAUSED'},{params:{access_token:TOKEN}});
  return res.data;
}

module.exports = {createCampaign,createAdSet,createCreative,createAd};