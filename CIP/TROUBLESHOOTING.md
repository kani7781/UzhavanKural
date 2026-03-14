# Troubleshooting Guide

## Common Error Messages and Solutions

### 1. "பின்னணி சேவையகம் இணைக்கப்படவில்லை" (Backend server not connected)

**Problem:** Frontend cannot connect to the backend API.

**Solutions:**
- Ensure the backend server is running:
  ```bash
  npm run dev
  ```
- Check if the server is running on port 5000:
  - Visit http://localhost:5000/api/health
  - Should return: `{"status":"ok","message":"UzhavanKural API is running"}`
- Verify the API URL in `client/src/utils/api.js`:
  - Default: `http://localhost:5000/api`
  - If using a different port, update it

### 2. "மைக்ரோஃபோன் அனுமதி தேவை" (Microphone permission required)

**Problem:** Browser doesn't have microphone access.

**Solutions:**
- Click the lock icon in the browser address bar
- Allow microphone access
- Refresh the page
- Try a different browser (Chrome/Edge recommended)

### 3. "Speech recognition failed" or "Text-to-speech conversion failed"

**Problem:** Speech services are not configured properly.

**Solutions:**

**For Google Cloud:**
- Verify `.env` file has `GOOGLE_APPLICATION_CREDENTIALS` set
- Check that the credentials JSON file path is correct
- Ensure APIs are enabled in Google Cloud Console:
  - Cloud Speech-to-Text API
  - Cloud Text-to-Speech API
- Verify you have quota/credits available

**For OpenAI Whisper (Alternative):**
- Set `OPENAI_API_KEY` in `.env`
- Ensure you have API credits

**Test the configuration:**
```bash
# Check if Google Cloud is configured
node -e "console.log(process.env.GOOGLE_APPLICATION_CREDENTIALS)"

# Test the speech service
node server/services/speechService.js
```

### 4. "Database connection failed"

**Problem:** MongoDB is not connected.

**Solutions:**
- **Local MongoDB:**
  - Ensure MongoDB service is running
  - Check connection string in `.env`: `mongodb://localhost:27017/uzhavankural`
  - Verify MongoDB is installed and running

- **MongoDB Atlas:**
  - Check connection string in `.env`
  - Ensure IP address is whitelisted in Atlas
  - Verify username and password are correct
  - Check network access settings

**Test connection:**
```bash
# Try connecting directly
mongosh "mongodb://localhost:27017/uzhavankural"
```

### 5. "Could not transcribe audio"

**Problem:** Audio recording or transcription failed.

**Solutions:**
- Ensure microphone is working
- Check browser console for errors
- Try speaking more clearly
- Ensure you're speaking in Tamil
- Check audio format compatibility

### 6. CORS Errors

**Problem:** Cross-origin requests are blocked.

**Solutions:**
- Ensure `cors` middleware is enabled in `server/index.js`
- Check that frontend and backend are on allowed origins
- For production, configure CORS properly

### 7. Port Already in Use

**Problem:** Port 5000 (or 3000) is already in use.

**Solutions:**

**Windows:**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
# Find and kill process
lsof -ti:5000 | xargs kill
```

Or change the port in `.env`:
```env
PORT=5001
```

## Debugging Steps

### 1. Check Backend Logs

Look at the terminal where the backend is running for error messages.

### 2. Check Browser Console

Open Developer Tools (F12) and check the Console tab for JavaScript errors.

### 3. Test API Endpoints Manually

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Test Query Processing:**
```bash
curl -X POST http://localhost:5000/api/query/process \
  -H "Content-Type: application/json" \
  -d '{"query":"நெல் பயிர் பற்றி சொல்லுங்கள்"}'
```

### 4. Verify Environment Variables

Create a test script:
```javascript
// test-env.js
require('dotenv').config();
console.log('MongoDB URI:', process.env.MONGODB_URI);
console.log('Google Credentials:', process.env.GOOGLE_APPLICATION_CREDENTIALS);
console.log('OpenAI Key:', process.env.OPENAI_API_KEY ? 'Set' : 'Not set');
```

Run: `node test-env.js`

### 5. Check Database Seeding

Ensure the database has data:
```bash
npm run seed
```

Verify data exists:
```bash
# Connect to MongoDB
mongosh "mongodb://localhost:27017/uzhavankural"

# Check collections
show collections

# Count documents
db.crops.countDocuments()
db.pests.countDocuments()
```

## Quick Diagnostic Checklist

- [ ] Backend server is running (`npm run dev`)
- [ ] Frontend is running (`npm run client`)
- [ ] MongoDB is connected and running
- [ ] Database is seeded (`npm run seed`)
- [ ] Environment variables are set (`.env` file exists)
- [ ] Google Cloud credentials are configured (or OpenAI API key)
- [ ] Browser has microphone permission
- [ ] No firewall blocking ports 3000 and 5000
- [ ] Node.js version is 14 or higher (`node --version`)

## Getting More Help

1. Check the browser console (F12) for detailed error messages
2. Check the backend terminal for server errors
3. Verify all dependencies are installed: `npm install`
4. Try clearing browser cache and refreshing
5. Check the README.md for setup instructions

## Common Issues by Symptom

| Symptom | Likely Cause | Solution |
|---------|-------------|----------|
| Error immediately on page load | Backend not running | Start backend server |
| Error when clicking speak button | Microphone permission | Allow mic access in browser |
| Error after speaking | Speech service not configured | Set up Google Cloud or OpenAI |
| No response after processing | Database empty | Run `npm run seed` |
| Connection refused | Wrong API URL or port | Check API_BASE_URL in frontend |


