const axios = require('axios');
const API = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}`;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function sendCampaignPreview(campaign) {
  const d = campaign.ai_response||{};
  const msg = `<b>🎯 Campaign Preview</b>\n\n<b>Campaign:</b> ${d.campaign_name}\n<b>Goal:</b> ${campaign.campaign_goal}\n<b>Budget:</b> ₱${d.daily_budget_php}/day\n<b>Objective:</b> ${d.campaign_objective}\n\n<b>Ad Copy:</b>\n${d.captions?d.captions[0]:''}\n${d.hooks?d.hooks[0]:''}\n${d.headlines?d.headlines[0]:''}`;
  const res = await axios.post(`${API}/sendMessage`,{chat_id:CHAT_ID,text:msg,parse_mode:'HTML',reply_markup:{inline_keyboard:[[ {text:'✅ Approve',callback_data:`approve_${campaign.id}`}, {text:'❌ Reject',callback_data:`reject_${campaign.id}`} ]]}});
  return res.data;
}

async function sendAlert(title,message,severity='info') {
  const emoji = {info:'ℹ️',warning:'⚠️',error:'❌'};
  await axios.post(`${API}/sendMessage`,{chat_id:CHAT_ID,text:`${emoji[severity]} <b>${title}</b>\n\n${message}`,parse_mode:'HTML'});
}

module.exports = {sendCampaignPreview,sendAlert};