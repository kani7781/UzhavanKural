# Quick Setup Guide

## Step-by-Step Installation

### 1. Install Node.js and MongoDB

**Node.js:**
- Download from https://nodejs.org/ (v14 or higher)
- Verify: `node --version`

**MongoDB:**
- **Local:** Download from https://www.mongodb.com/try/download/community
- **Cloud (Recommended):** Use MongoDB Atlas (free tier available)

### 2. Clone/Download Project

```bash
cd uzhavan-kural
```

### 3. Install Dependencies

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### 4. Configure Environment

Create a `.env` file in the root directory (copy from `env.example`):

```bash
# Windows
copy env.example .env

# Linux/Mac
cp env.example .env
```

Edit `.env` and add your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/uzhavankural
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/uzhavankural

# For Google Cloud (Recommended):
GOOGLE_APPLICATION_CREDENTIALS=path/to/google-credentials.json

# OR for OpenAI Whisper:
OPENAI_API_KEY=your_openai_api_key
```

### 5. Set Up Google Cloud Speech API (Recommended)

1. Go to https://console.cloud.google.com/
2. Create a new project (or select existing)
3. Enable APIs:
   - Cloud Speech-to-Text API
   - Cloud Text-to-Speech API
4. Create Service Account:
   - Go to "IAM & Admin" > "Service Accounts"
   - Create new service account
   - Download JSON key file
   - Set path in `.env` file

**Free Tier:** Google Cloud offers free tier with 60 minutes/month of speech recognition.

### 6. Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Start MongoDB service
# Windows: Run MongoDB as service or use mongod command
# Linux/Mac: mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### 7. Seed the Database

```bash
npm run seed
```

This populates the database with sample agricultural data.

### 8. Start the Application

**Option A: Run Both Together**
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

### 9. Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

## Testing the Application

1. Open http://localhost:3000 in your browser
2. Allow microphone access when prompted
3. Click and hold the "பேசு" (Speak) button
4. Say something in Tamil like: "நெல் பயிர் பற்றி சொல்லுங்கள்"
5. Release the button
6. Wait for the response (text and audio)

## Troubleshooting

### Microphone Not Working
- Check browser permissions
- Use Chrome or Edge (best support)
- Ensure HTTPS in production (required for microphone)

### Speech Recognition Errors
- Verify Google Cloud credentials path
- Check API quotas in Google Cloud Console
- Try OpenAI Whisper as alternative

### Database Connection Failed
- Verify MongoDB is running (if local)
- Check connection string in `.env`
- Ensure network access (if using Atlas)

### Port Already in Use
- Change `PORT` in `.env`
- Or kill process using port 5000:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # Linux/Mac
  lsof -ti:5000 | xargs kill
  ```

## Next Steps

- Add more agricultural data to the database
- Customize the UI in `client/src/components/`
- Improve NLP in `server/services/nlpService.js`
- Add more features as needed

## Production Deployment

1. Build React app: `cd client && npm run build`
2. Set `NODE_ENV=production` in `.env`
3. Use process manager like PM2: `pm2 start server/index.js`
4. Set up reverse proxy (nginx) if needed
5. Use HTTPS (required for microphone access)


