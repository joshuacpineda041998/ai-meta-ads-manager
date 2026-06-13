const express = require('express');
const router = express.Router();
const meta = require('../services/metaService');
const db = require('../services/databaseService');
const tg = require('../services/telegramService');

router.post('/publish-campaign', async (req,res) => {
  try {
    const {campaign_id,image_url} = req.body;
    if(!campaign_id) return res.status(400).json({error:'campaign_id required'});
    const campaign = await db.getCampaign(campaign_id);
    if(!campaign) return res.status(404).json({error:'not found'});
    if(campaign.status!=='approved') return res.status(400).json({error:'not approved'});
    const d = campaign.ai_response;
    const metaCampaign = await meta.createCampaign(d);
    const adset = await meta.createAdSet(metaCampaign.id,d);
    const creative = await meta.createCreative({name:d.campaign_name,caption:d.captions[0],headline:d.headlines[0],image_url});
    const ad = await meta.createAd(adset.id,creative.id,{ad_name:d.campaign_name});
    await db.updateCampaignWithMetaIds(campaign_id,{campaign_id:metaCampaign.id,adset_id:adset.id,creative_id:creative.id});
    await tg.sendAlert('✅ Published',`Campaign "${d.campaign_name}" published!`,'info');
    res.json({success:true,meta_ids:{campaign_id:metaCampaign.id,adset_id:adset.id,creative_id:creative.id}});
  } catch(e) {res.status(500).json({error:e.message});}
});

module.exports = router;