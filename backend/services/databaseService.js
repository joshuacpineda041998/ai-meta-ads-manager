const {createClient} = require('@supabase/supabase-js');
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function createCampaign(data) {
  const {data:result,error} = await supabase.from('campaigns').insert([{campaign_goal:data.campaign_goal,campaign_name:data.campaign_name,status:'pending_approval',created_by:data.created_by||'admin',ai_response:data.ai_response}]).select();
  if(error) throw error;
  return result[0];
}

async function getCampaign(id) {
  const {data,error} = await supabase.from('campaigns').select('*').eq('id',id).single();
  if(error) throw error;
  return data;
}

async function getAllCampaigns(filters={}) {
  let q = supabase.from('campaigns').select('*');
  if(filters.status) q = q.eq('status',filters.status);
  const {data,error} = await q.order('created_at',{ascending:false});
  if(error) throw error;
  return data;
}

async function updateCampaignStatus(id,status,reason=null) {
  const update = {status,updated_at:new Date().toISOString()};
  if(reason) update.approval_reason = reason;
  const {data,error} = await supabase.from('campaigns').update(update).eq('id',id).select();
  if(error) throw error;
  return data[0];
}

async function updateCampaignWithMetaIds(id,metaIds) {
  const {data,error} = await supabase.from('campaigns').update({meta_campaign_id:metaIds.campaign_id,meta_adset_id:metaIds.adset_id,meta_creative_id:metaIds.creative_id,status:'published',updated_at:new Date().toISOString()}).eq('id',id).select();
  if(error) throw error;
  return data[0];
}

module.exports = {createCampaign,getCampaign,getAllCampaigns,updateCampaignStatus,updateCampaignWithMetaIds};