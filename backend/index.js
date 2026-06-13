require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json({limit:'10mb'}));
app.use(bodyParser.urlencoded({limit:'10mb',extended:true}));

app.use('/api/ai', require('./routes/ai'));
app.use('/api/meta', require('./routes/meta'));
app.use('/api/telegram', require('./routes/telegram'));
app.use('/webhooks', require('./routes/webhooks'));

app.get('/health', (req,res) => res.json({status:'OK'}));
app.get('/', (req,res) => res.json({message:'AI Meta Ads Backend',version:'1.0.0'}));
app.use((err,req,res) => res.status(500).json({error:err.message}));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server on port ${PORT}`));