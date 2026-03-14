# 🔍 Query Processing Debug Guide

## How to See What Query is Being Processed

### 1. Check Backend Terminal

When you speak, you'll see in the backend terminal:

```
🎤 Processing audio... Size: 12345 bytes
📝 Transcription result (Tamil): நெல் பயிர் பற்றி சொல்லுங்கள்
   Transcription type: string
   Transcription length: 25
🤖 Processing Tamil query...
🔍 Processing Tamil Query: நெல் பயிர் பற்றி சொல்லுங்கள்
   Query length: 25 characters
   Checking query type with keywords...
   ✅ Matched keyword "பயிர்" → Type: crop
   ✅ Response generated successfully
   Response length: 150 characters
✅ Query processed. Type: crop
```

### 2. Check Browser Console

Open browser console (F12) and you'll see:

```
🎤 Browser STT Result (Tamil): நெல் பயிர் பற்றி சொல்லுங்கள்
✅ Query processed successfully
   Original Tamil Query: நெல் பயிர் பற்றி சொல்லுங்கள்
   Query Type: crop
   Response: நெல் பயிர் பற்றிய தகவல்கள்:...
```

### 3. Check Frontend Display

The app shows:
- **Your Question (Tamil):** The Tamil text from speech recognition
- **Answer (Tamil):** The Tamil response from the system

## Understanding the Flow

1. **Speech → Text (Tamil)**
   - Your Tamil speech is converted to Tamil text
   - Shown in backend: `📝 Transcription result (Tamil): ...`

2. **Query Processing (Tamil)**
   - Tamil text is analyzed to find keywords
   - Shown in backend: `🔍 Processing Tamil Query: ...`
   - Query type is detected: `✅ Matched keyword "..." → Type: ...`

3. **Response Generation (Tamil)**
   - System generates Tamil response
   - Shown in backend: `✅ Response generated successfully`

4. **Display (Tamil)**
   - Both query and response shown in Tamil
   - Frontend displays Tamil text

## Common Issues

### Issue: Query Shows in English

**Check:**
1. Backend terminal - what does `📝 Transcription result` show?
2. If it shows English, the speech recognition is converting to English
3. Make sure speech service is set to Tamil (`ta-IN`)

**Fix:**
- Browser Speech: Already set to `ta-IN`
- Azure: Check language code is `ta-IN`
- OpenAI: Check language parameter is `ta`

### Issue: Query Type Not Detected

**Check:**
1. Backend terminal - does it show `⚠️  No keyword match found`?
2. Your query might not contain recognized keywords

**Fix:**
- Add more keywords to `server/services/nlpService.js`
- Speak using common Tamil farming terms

### Issue: Response is in English

**Check:**
1. Backend terminal - what does `Response generated` show?
2. Database might have English data instead of Tamil

**Fix:**
- Run `npm run seed` to populate Tamil data
- Check database has Tamil content

## Tamil Keywords Recognized

The system recognizes these Tamil keywords:

- **Crop (பயிர்):** பயிர், விளைச்சல், விதை, நடவு, அறுவடை, நெல், கோதுமை, etc.
- **Pest (பூச்சி):** பூச்சி, எறும்பு, வண்டு, தீங்கு, கொல்லி
- **Disease (நோய்):** நோய், வியாதி, காயம், அழுகல், மஞ்சள்
- **Weather (வானிலை):** வானிலை, மழை, வெயில், காலநிலை
- **Fertilizer (உரம்):** உரம், வேதியல் உரம், கரிம உரம்
- **Scheme (திட்டம்):** திட்டம், அரசு திட்டம், உதவி, மானியம்

## Example Queries That Work

- "நெல் பயிர் பற்றி சொல்லுங்கள்" → Crop query
- "பூச்சி பிரச்சனை என்ன?" → Pest query
- "வானிலை முன்னறிவிப்பு" → Weather query
- "உரம் பயன்பாடு" → Fertilizer query
- "அரசு திட்டங்கள்" → Scheme query

## Debugging Steps

1. **Check Backend Logs:**
   ```bash
   # Look for these lines when you speak:
   📝 Transcription result (Tamil): ...
   🔍 Processing Tamil Query: ...
   ✅ Matched keyword ... → Type: ...
   ```

2. **Check Browser Console:**
   - Press F12
   - Go to Console tab
   - Look for query processing logs

3. **Test with Simple Query:**
   - Say: "நெல்" (just one word)
   - Check if it detects as "crop" type

4. **Check Database:**
   ```bash
   # Make sure database has Tamil data
   npm run seed
   ```

## Adding More Keywords

To add more Tamil keywords, edit `server/services/nlpService.js`:

```javascript
this.keywords = {
  crop: ['பயிர்', 'விளைச்சல்', 'your_new_keyword_here'],
  // ... other types
};
```

Then restart the backend.


