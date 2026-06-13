const express = require('express');
const router = express.Router();

router.post('/telegram', (req,res) => res.json({ok:true}));
router.get('/telegram', (req,res) => res.json({message:'active'}));

router.post('/facebook', (req,res) => {
  const token = req.query['hub.verify_token'];
  if(token === process.env.WEBHOOK_VERIFY_TOKEN) res.send(req.query['hub.challenge']);
  else res.status(403).send('invalid');
});

router.get('/facebook', (req,res) => {
  const token = req.query['hub.verify_token'];
  if(token === process.env.WEBHOOK_VERIFY_TOKEN) res.send(req.query['hub.challenge']);
  else res.status(403).send('invalid');
});

module.exports = router;