# ⚡ Quick Fix - 3 Steps

## Step 1: Create .env File

**Option A: Use the setup script (Easiest!)**
```bash
npm run setup
```
This will ask you questions and create the `.env` file automatically.

**Option B: Manual method**
```bash
# Windows PowerShell
copy env.example .env

# Or create it manually in the root folder
```

## Step 2: Configure Speech Service

Edit the `.env` file and add **ONE** of these:

### Option A: Google Cloud (Recommended)
```env
GOOGLE_APPLICATION_CREDENTIALS=C:\path\to\your\credentials.json
```

**How to get it:**
1. Go to https://console.cloud.google.com/
2. Create project → Enable "Speech-to-Text API" and "Text-to-Speech API"
3. Create Service Account → Download JSON key
4. Put the file path in `.env`

### Option B: OpenAI (Alternative)
```env
OPENAI_API_KEY=sk-your-api-key-here
```

**How to get it:**
1. Go to https://platform.openai.com/
2. Get your API key
3. Add it to `.env`

⚠️ **Note:** OpenAI only works for Speech-to-Text. You still need Google Cloud for Text-to-Speech.

## Step 3: Run Everything

```bash
# 1. Seed the database (add sample data)
npm run seed

# 2. Start backend (Terminal 1)
npm run dev

# 3. Start frontend (Terminal 2)
npm run client

# OR run both together:
npm run dev:all
```

## ✅ Done!

Open http://localhost:3000 in your browser.

---

## 🆘 If You Still Get Errors

Run this to check what's wrong:
```bash
npm run check
```

This will tell you exactly what's missing!


