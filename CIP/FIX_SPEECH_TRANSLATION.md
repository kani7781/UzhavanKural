# 🔧 Fix: Speech Not Translating

## Problem
When you speak, the app doesn't translate your Tamil speech to text.

## Quick Diagnosis

### Step 1: Check Backend Terminal
Look at the terminal where you ran `npm run dev`. You should see:

**If configured correctly:**
```
✅ Google Cloud Speech services initialized
🎤 Processing audio... Size: 12345 bytes
📝 Transcription result: நெல் பயிர் பற்றி
```

**If NOT configured:**
```
⚠️  No speech service configured. Voice features will not work.
   Please set GOOGLE_APPLICATION_CREDENTIALS or OPENAI_API_KEY in .env
```

### Step 2: Check Your .env File

Open `.env` file and verify you have **ONE** of these:

```env
# Option 1: Google Cloud (Recommended)
GOOGLE_APPLICATION_CREDENTIALS=C:\path\to\credentials.json

# OR Option 2: OpenAI
OPENAI_API_KEY=sk-your-key-here
```

## Solutions

### Solution 1: Set Up Google Cloud (Best Option)

1. **Go to Google Cloud Console:**
   - https://console.cloud.google.com/

2. **Create/Select Project**

3. **Enable APIs:**
   - Search for "Speech-to-Text API" → Enable
   - Search for "Text-to-Speech API" → Enable

4. **Create Service Account:**
   - Go to "IAM & Admin" → "Service Accounts"
   - Click "Create Service Account"
   - Give it a name (e.g., "uzhavan-kural")
   - Grant roles: "Cloud Speech Client" and "Cloud Text-to-Speech API User"
   - Click "Create Key" → Choose JSON → Download

5. **Add to .env:**
   ```env
   GOOGLE_APPLICATION_CREDENTIALS=C:\Users\YourName\Downloads\your-project-credentials.json
   ```
   ⚠️ Use the **actual path** to your downloaded JSON file!

6. **Restart Backend:**
   ```bash
   # Stop the server (Ctrl+C)
   # Then restart:
   npm run dev
   ```

7. **Check Terminal:**
   You should now see: `✅ Google Cloud Speech services initialized`

### Solution 2: Use OpenAI (Alternative)

1. **Get API Key:**
   - Go to https://platform.openai.com/
   - Get your API key

2. **Add to .env:**
   ```env
   OPENAI_API_KEY=sk-your-actual-key-here
   ```

3. **Restart Backend**

⚠️ **Note:** OpenAI only works for Speech-to-Text. You still need Google Cloud for Text-to-Speech (voice responses).

## Common Issues

### Issue 1: "Credentials file not found"

**Error in terminal:**
```
⚠️  Google Cloud credentials file not found: C:\path\to\file.json
```

**Fix:**
- Check the path in `.env` is correct
- Make sure the file exists at that location
- Use full absolute path (not relative)

### Issue 2: "No speech-to-text service configured"

**Error in terminal:**
```
⚠️  No speech service configured
```

**Fix:**
- Make sure `.env` file exists in the root folder
- Make sure you added `GOOGLE_APPLICATION_CREDENTIALS` or `OPENAI_API_KEY`
- Restart the backend after adding it

### Issue 3: "Could not transcribe audio"

**Possible causes:**
- Audio is too quiet
- Background noise
- Not speaking in Tamil
- Microphone not working

**Fix:**
- Speak clearly and loudly
- Reduce background noise
- Check microphone is working
- Try speaking in Tamil clearly

### Issue 4: Empty transcription

**Backend shows:**
```
📝 Transcription result: (empty)
```

**Possible causes:**
- Speech service quota exceeded
- Audio format not supported
- Speech too short

**Fix:**
- Check Google Cloud quotas
- Speak for at least 2-3 seconds
- Try again

## Testing

### Test 1: Check if Speech Service is Loaded

Look at backend terminal when it starts:
- ✅ Should see: `✅ Google Cloud Speech services initialized`
- ❌ If you see: `⚠️  No speech service configured` → You need to set up credentials

### Test 2: Test with Simple Query

1. Click and hold "பேசு" button
2. Say clearly in Tamil: "நெல் பயிர்"
3. Release button
4. Check backend terminal for transcription

### Test 3: Check Browser Console

1. Open browser (F12)
2. Go to Console tab
3. Try speaking
4. Look for error messages

## Still Not Working?

1. **Run diagnostic:**
   ```bash
   npm run check
   ```

2. **Check backend logs:**
   - Look at the terminal where `npm run dev` is running
   - Copy the error message

3. **Verify .env file:**
   ```bash
   # Make sure .env is in root folder
   # Same level as package.json
   ```

4. **Test API directly:**
   ```bash
   # Check if backend is running
   curl http://localhost:5000/api/health
   ```

## Quick Checklist

- [ ] `.env` file exists in root folder
- [ ] `GOOGLE_APPLICATION_CREDENTIALS` or `OPENAI_API_KEY` is set in `.env`
- [ ] Credentials file path is correct (if using Google Cloud)
- [ ] Backend restarted after adding credentials
- [ ] Backend terminal shows: `✅ Google Cloud Speech services initialized`
- [ ] Microphone permission granted in browser
- [ ] Speaking clearly in Tamil

---

**Most Common Fix:** Add `GOOGLE_APPLICATION_CREDENTIALS` to `.env` file with the correct path to your credentials JSON file, then restart the backend!


