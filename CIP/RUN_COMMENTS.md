# 📝 Running UzhavanKural - Step by Step Comments

## ⚠️ IMPORTANT: The Server Error You're Seeing

The error "சேவையகப் பிழை" (Server Error) appears because **speech services are not configured**. 
The app needs either Google Cloud Speech API or OpenAI API to convert speech to text.

## 🚀 Quick Run Instructions

### 1️⃣ Install Everything First
```bash
# Install server packages
npm install

# Install React frontend packages  
cd client
npm install
cd ..
```

### 2️⃣ Create .env File
```bash
# Copy the example file
copy env.example .env
```

Then edit `.env` and add:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/uzhavankural

# YOU MUST ADD ONE OF THESE:
# Option 1: Google Cloud (Best - Free tier available)
GOOGLE_APPLICATION_CREDENTIALS=C:\path\to\google-credentials.json

# OR Option 2: OpenAI (For STT only)
OPENAI_API_KEY=sk-your-key-here
```

### 3️⃣ Set Up MongoDB

**Easy Way - Use MongoDB Atlas (Free Cloud):**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up (free)
3. Create cluster
4. Get connection string
5. Put it in `.env` as `MONGODB_URI`

**Or Use Local MongoDB:**
- Install MongoDB
- Make sure it's running
- Use: `mongodb://localhost:27017/uzhavankural`

### 4️⃣ Set Up Speech Service (REQUIRED!)

**Option A: Google Cloud (Recommended)**

1. Go to https://console.cloud.google.com/
2. Create project
3. Enable these APIs:
   - Cloud Speech-to-Text API
   - Cloud Text-to-Speech API
4. Create Service Account:
   - IAM & Admin → Service Accounts → Create
   - Download JSON key
5. Put path in `.env`:
   ```
   GOOGLE_APPLICATION_CREDENTIALS=C:\Users\YourName\Downloads\credentials.json
   ```

**Option B: OpenAI (STT Only)**

1. Get key from https://platform.openai.com/
2. Add to `.env`:
   ```
   OPENAI_API_KEY=sk-...
   ```
   ⚠️ Note: This only works for speech-to-text. You still need Google for text-to-speech.

### 5️⃣ Seed Database
```bash
npm run seed
```
This adds sample data (crops, pests, etc.)

### 6️⃣ Run the App

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

**OR run both together:**
```bash
npm run dev:all
```

### 7️⃣ Open Browser
Go to: http://localhost:3000

## 🔍 Troubleshooting the Error

### Check What's Wrong:

1. **Run diagnostic:**
   ```bash
   npm run check
   ```

2. **Check backend terminal** - You'll see the exact error:
   ```
   STT error: Error: No speech-to-text service configured...
   ```

3. **Common fixes:**
   - ❌ No speech service → Set up Google Cloud or OpenAI
   - ❌ MongoDB not connected → Check MONGODB_URI
   - ❌ Database empty → Run `npm run seed`
   - ❌ Backend not running → Start with `npm run dev`

### Test if Backend Works:

Open browser: http://localhost:5000/api/health

Should show: `{"status":"ok","message":"UzhavanKural API is running"}`

## 📋 Checklist Before Running

- [ ] `npm install` completed
- [ ] `cd client && npm install` completed
- [ ] `.env` file created
- [ ] `MONGODB_URI` set in `.env`
- [ ] Google Cloud credentials OR OpenAI API key set
- [ ] MongoDB running (local) or Atlas connection working
- [ ] `npm run seed` completed successfully
- [ ] Backend running (`npm run dev`)
- [ ] Frontend running (`npm run client`)

## 💡 Quick Test Without Voice

You can test the query processing without voice:

```bash
curl -X POST http://localhost:5000/api/query/process ^
  -H "Content-Type: application/json" ^
  -d "{\"query\":\"நெல் பயிர் பற்றி சொல்லுங்கள்\"}"
```

This will work even without speech services configured!

## 🎯 What Each Command Does

- `npm install` - Installs backend dependencies
- `cd client && npm install` - Installs React frontend dependencies
- `npm run seed` - Adds sample data to database
- `npm run dev` - Starts backend server (port 5000)
- `npm run client` - Starts React app (port 3000)
- `npm run dev:all` - Runs both together
- `npm run check` - Diagnoses setup issues

## 🆘 Still Getting Errors?

1. **Check browser console** (F12) for frontend errors
2. **Check backend terminal** for server errors
3. **Run `npm run check`** to see what's missing
4. **Read `TROUBLESHOOTING.md`** for detailed solutions

---

**Remember:** The voice features won't work until you configure Google Cloud or OpenAI API!


