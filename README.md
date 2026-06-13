# AI Meta Ads Manager - Full Setup Tutorial

A full-stack AI-powered Facebook Ads Manager for real estate campaigns. This app generates complete ad campaigns using OpenAI, creates drafts in Meta Ads Manager, and requires Telegram approval before publishing.

## 🎯 Features

✅ Admin dashboard with campaign management  
✅ AI campaign generator (goals, budget, audience)  
✅ AI-generated captions, hooks, and headlines  
✅ AI image prompt generator  
✅ Meta campaign draft creator  
✅ Telegram bot for campaign preview & approval/rejection  
✅ Meta Ads publishing only after approval  
✅ Campaign performance checker  
✅ Daily Telegram reports  
✅ Facebook Lead Ads webhook support  
✅ Housing special ad category compliance  

## 🏗️ Tech Stack

**Frontend:** React + Vite + Tailwind CSS  
**Backend:** Node.js + Express  
**AI:** OpenAI API  
**Ads Manager:** Meta Marketing API (Graph API)  
**Approval:** Telegram Bot API  
**Database:** Supabase (PostgreSQL)  
**Deployment:** Vercel (Frontend) + Render (Backend)  

## 📋 Prerequisites

Before starting, ensure you have:

- Node.js 16+ and npm/yarn installed
- Git installed
- A Meta (Facebook) Business Account
- An OpenAI API key
- A Telegram Bot Token
- A Supabase account
- Basic knowledge of environment variables

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/joshuacpineda041998/ai-meta-ads-manager.git
cd ai-meta-ads-manager
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your API keys
npm run dev
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:5173`

## 🔧 Configuration

### Backend Environment Variables

```env
PORT=5000
NODE_ENV=development
OPENAI_API_KEY=sk-your-key
META_ACCESS_TOKEN=your-token
META_AD_ACCOUNT_ID=act_xxxxx
META_PAGE_ID=your-page-id
TELEGRAM_BOT_TOKEN=your-bot-token
TELEGRAM_CHAT_ID=your-chat-id
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-key
WEBHOOK_VERIFY_TOKEN=random-string
```

### Supabase Setup

Run this SQL in Supabase:

```sql
CREATE TABLE campaigns (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  campaign_goal TEXT NOT NULL,
  campaign_name TEXT NOT NULL,
  status TEXT DEFAULT 'pending_approval',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by TEXT,
  ai_response JSONB,
  meta_campaign_id TEXT,
  meta_adset_id TEXT,
  meta_creative_id TEXT,
  telegram_message_id TEXT,
  approval_reason TEXT
);

CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE,
  lead_data JSONB,
  received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  contacted BOOLEAN DEFAULT FALSE
);

CREATE TABLE daily_reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  report_date DATE DEFAULT CURRENT_DATE,
  total_campaigns INT DEFAULT 0,
  active_campaigns INT DEFAULT 0,
  total_budget DECIMAL DEFAULT 0,
  total_leads INT DEFAULT 0,
  report_text TEXT,
  sent_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audit_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  action TEXT NOT NULL,
  campaign_id UUID REFERENCES campaigns(id) ON DELETE SET NULL,
  details JSONB,
  user_ip TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 📱 Telegram Setup

1. Message `@BotFather` on Telegram
2. Send `/newbot`
3. Follow prompts to create bot
4. Copy token to `TELEGRAM_BOT_TOKEN`
5. Message `@userinfobot` to get your Chat ID
6. Copy to `TELEGRAM_CHAT_ID`

## 🔑 OpenAI Setup

1. Go to https://platform.openai.com/api-keys
2. Create new API key
3. Copy to `OPENAI_API_KEY` in `.env`

## 📊 Meta Setup

1. Create app at https://developers.facebook.com
2. Add Marketing API
3. Generate access token
4. Get Ad Account ID from Business Suite
5. Get Page ID from your Facebook Page

## 🚀 Deployment

### Deploy Backend to Render

1. Push code to GitHub
2. Go to render.com
3. Create new Web Service
4. Connect repository
5. Build: `cd backend && npm install`
6. Start: `npm start`
7. Add env vars

### Deploy Frontend to Vercel

1. Go to vercel.com
2. Import repository
3. Root directory: `frontend`
4. Add `VITE_API_URL` env var
5. Deploy

## 📚 Project Structure

```
ai-meta-ads-manager/
├── backend/
│   ├── routes/
│   │   ├── ai.js
│   │   ├── meta.js
│   │   ├── telegram.js
│   │   └── webhooks.js
│   ├── services/
│   │   ├── openaiService.js
│   │   ├── metaService.js
│   │   ├── telegramService.js
│   │   └── databaseService.js
│   ├── index.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Dashboard.jsx
    │   │   ├── CampaignGenerator.jsx
    │   │   └── CampaignsList.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── .env.example
```

## 🧪 Testing

### Test Campaign Generation

```bash
curl -X POST http://localhost:5000/api/ai/generate-campaign \
  -H "Content-Type: application/json" \
  -d '{"campaign_goal": "Create a campaign for qualified buyers near Clark, budget 150/day"}'
```

### Test Telegram Alert

```bash
curl -X POST http://localhost:5000/api/telegram/send-alert \
  -H "Content-Type: application/json" \
  -d '{"title": "Test", "message": "Testing", "severity": "info"}'
```

## 🔒 Security

✅ Never commit `.env` files  
✅ Use environment variables for all secrets  
✅ Rotate tokens regularly  
✅ Use HTTPS in production  
✅ Validate all inputs  
✅ Log all admin actions  

## 📞 Troubleshooting

**"Cannot find module"** → Run `npm install`  
**"Port already in use"** → Change PORT in `.env`  
**"Telegram token invalid"** → Check `.env`  
**"Meta API error"** → Verify Ad Account ID format: `act_XXXXX`  
**"Supabase connection error"** → Check URL and API key  

## 📄 License

MIT License

---

**Happy campaigning! 🚀**