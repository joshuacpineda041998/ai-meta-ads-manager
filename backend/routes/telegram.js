const express = require('express');
const router = express.Router();
const db = require('../services/databaseService');
const tg = require('../services/telegramService');

router.post('/send-alert', async (req,res) => {
  try {
    const {title,message,severity} = req.body;
    if(!title||!message) return res.status(400).json({error:'required'});
    await tg.sendAlert(title,message,severity);
    res.json({success:true});
  } catch(e) {res.status(500).json({error:e.message});}
});

router.post('/handle-callback', async (req,res) => {
  try {
    const {callback_query} = req.body;
    if(!callback_query) return res.status(400).json({error:'no callback'});
    const [action,id] = callback_query.data.split('_');
    if(action==='approve') await db.updateCampaignStatus(id,'approved','Admin approved');
    else if(action==='reject') await db.updateCampaignStatus(id,'rejected','Admin rejected');
    res.json({success:true});
  } catch(e) {res.status(500).json({error:e.message});}
});

module.exports = router;