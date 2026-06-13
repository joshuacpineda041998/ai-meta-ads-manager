const express = require('express');
const router = express.Router();
const openai = require('../services/openaiService');
const db = require('../services/databaseService');
const tg = require('../services/telegramService');

router.post('/generate-campaign', async (req,res) => {
  try {
    const {campaign_goal} = req.body;
    if(!campaign_goal) return res.status(400).json({error:'goal required'});
    const structure = await openai.generateCampaignStructure(campaign_goal);
    const compliance = await openai.checkCompliance(structure);
    structure.compliance_warnings = compliance.warnings;
    const campaign = await db.createCampaign({campaign_goal,campaign_name:structure.campaign_name,created_by:'admin',ai_response:structure});
    await tg.sendCampaignPreview(campaign);
    res.json({success:true,campaign_id:campaign.id,status:'pending_approval',structure});
  } catch(e) {res.status(500).json({error:e.message});}
});

router.get('/campaign/:id', async (req,res) => {
  try {
    const campaign = await db.getCampaign(req.params.id);
    if(!campaign) return res.status(404).json({error:'not found'});
    res.json({success:true,campaign});
  } catch(e) {res.status(500).json({error:e.message});}
});

router.get('/campaigns', async (req,res) => {
  try {
    const campaigns = await db.getAllCampaigns(req.query);
    res.json({success:true,campaigns,total:campaigns.length});
  } catch(e) {res.status(500).json({error:e.message});}
});

module.exports = router;