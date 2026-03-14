# 🚀 How to Run UzhavanKural

## Quick Start Guide

### Step 1: Install Dependencies

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### Step 2: Set Up Environment

1. **Create `.env` file** in the root directory:
   ```bash
   # Copy the example file
   copy env.example .env
   # Or on Linux/Mac:
   # cp env.example .env
   ```

2. **Edit `.env` file** with your configuration:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/uzhavankural
   
   # Option 1: Google Cloud (Recommended for production)
   GOOGLE_APPLICATION_CREDENTIALS=path/to/your/google-credentials.json
   
   # Option 2: OpenAI (Alternative for STT only)
   OPENAI_API_KEY=your_openai_api_key_here
   ```

### Step 3: Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Make sure MongoDB is installed and running
# Windows: MongoDB should run as a service
# Linux/Mac: mongod
```

**Option B: MongoDB Atlas (Cloud - Free)**
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Step 4: Set Up Speech Services

**IMPORTANT:** You need at least ONE speech service configured:

#### Option 1: Google Cloud (Recommended - Free Tier Available)

1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable APIs:
   - Cloud Speech-to-Text API
   - Cloud Text-to-Speech API
4. Create Service Account:
   - Go to "IAM & Admin" > "Service Accounts"
   - Create new service account
   - Download JSON key file
5. Set path in `.env`:
   ```env
   GOOGLE_APPLICATION_CREDENTIALS=C:\path\to\credentials.json
   ```

**Free Tier:** 60 minutes/month of speech recognition

#### Option 2: OpenAI Whisper (STT Only)

1. Get API key from https://platform.openai.com/
2. Add to `.env`:
   ```env
   OPENAI_API_KEY=sk-your-key-here
   ```
3. **Note:** This only works for Speech-to-Text. You'll still need Google Cloud for Text-to-Speech.

### Step 5: Seed the Database

```bash
npm run seed
```

This populates the database with sample agricultural data.

### Step 6: Run the Application

**Option A: Run Both Together (Recommended)**
```bash
npm run dev:all
```

**Option B: Run Separately**

Terminal 1 (Backend):
```bash
npm run dev
```

Terminal 2 (Frontend):
```bash
npm run client
```

### Step 7: Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

## Troubleshooting the Server Error

If you see "சேவையகப் பிழை" (Server Error), check:

### 1. Check if Backend is Running

Open a new terminal and run:
```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
🌾 UzhavanKural API is ready!
```

### 2. Run Diagnostic Check

```bash
npm run check
```

This will check:
- ✅ Environment variables
- ✅ MongoDB connection
- ✅ Speech service configuration
- ✅ Database data

### 3. Common Issues

**Issue: "No speech-to-text service configured"**
- **Solution:** Set up Google Cloud or OpenAI API key in `.env`

**Issue: "MongoDB connection failed"**
- **Solution:** 
  - Ensure MongoDB is running (if local)
  - Check `MONGODB_URI` in `.env`
  - Verify connection string is correct

**Issue: "Database is empty"**
- **Solution:** Run `npm run seed`

**Issue: "Port 5000 already in use"**
- **Solution:** Change `PORT` in `.env` or kill the process using port 5000

### 4. Check Server Logs

Look at the terminal where the backend is running. You'll see detailed error messages like:
```
STT error: Error: No speech-to-text service configured...
```

### 5. Test API Manually

Open browser or use curl:
```bash
# Health check
curl http://localhost:5000/api/health

# Should return: {"status":"ok","message":"UzhavanKural API is running"}
```

## Quick Test Without Speech Services

If you want to test the app without setting up speech services first, you can:

1. Test the query processing directly:
   ```bash
   curl -X POST http://localhost:5000/api/query/process \
     -H "Content-Type: application/json" \
     -d "{\"query\":\"நெல் பயிர் பற்றி சொல்லுங்கள்\"}"
   ```

2. The frontend will show an error when trying to use voice, but you can see the backend is working.

## Production Deployment

For production:
1. Set `NODE_ENV=production` in `.env`
2. Build React app: `cd client && npm run build`
3. Use HTTPS (required for microphone access)
4. Use process manager like PM2

## Need Help?

1. Check `TROUBLESHOOTING.md` for detailed solutions
2. Check browser console (F12) for frontend errors
3. Check backend terminal for server errors
4. Run `npm run check` to diagnose setup issues

---

**Remember:** The app requires either Google Cloud credentials OR OpenAI API key to work with voice features!


