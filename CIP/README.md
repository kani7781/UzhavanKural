# 🌾 உழவன் குரல் (UzhavanKural)

A voice-based smart farming assistant for Tamil-speaking farmers. This application allows farmers to speak in Tamil and receive voice responses about crops, pests, diseases, weather, fertilizers, and government schemes.

## Features

- 🎤 **Tamil Speech-to-Text (STT)** - Convert Tamil speech to text
- 🤖 **AI/NLP Processing** - Intelligent query processing for agricultural information
- 🔊 **Tamil Text-to-Speech (TTS)** - Convert responses to Tamil voice
- 📱 **Responsive UI** - Simple, farmer-friendly interface
- 💾 **MongoDB Database** - Stores agricultural knowledge base

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js/Express
- **Database**: MongoDB
- **Speech Services**: Google Cloud Speech API / OpenAI Whisper
- **TTS**: Google Cloud Text-to-Speech

## Project Structure

```
uzhavan-kural/
├── server/
│   ├── models/          # MongoDB models
│   │   ├── Crop.js
│   │   ├── Pest.js
│   │   ├── Disease.js
│   │   ├── Weather.js
│   │   └── GovernmentScheme.js
│   ├── routes/          # API routes
│   │   ├── query.js
│   │   ├── speech.js
│   │   └── data.js
│   ├── services/        # Business logic
│   │   ├── speechService.js
│   │   └── nlpService.js
│   ├── scripts/         # Database seeding
│   │   └── seedDatabase.js
│   └── index.js         # Server entry point
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── VoiceAssistant.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── audioRecorder.js
│   │   ├── App.js
│   │   └── index.js
│   └── public/
└── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Google Cloud account (for Speech API) OR OpenAI API key (for Whisper)

### 1. Install Dependencies

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/uzhavankural

# Option 1: Google Cloud (Recommended)
GOOGLE_APPLICATION_CREDENTIALS=path/to/your/google-credentials.json

# Option 2: OpenAI (Alternative for STT)
OPENAI_API_KEY=your_openai_api_key_here

NODE_ENV=development
```

### 3. Set Up Google Cloud (Recommended)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Cloud Speech-to-Text API** and **Cloud Text-to-Speech API**
4. Create a service account and download JSON credentials
5. Set the path in `.env` file

### 4. Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB locally
# Then start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string and update `MONGODB_URI` in `.env`

### 5. Seed the Database

```bash
npm run seed
```

This will populate the database with sample data for crops, pests, diseases, weather, and government schemes.

### 6. Run the Application

**Development Mode (Both Server & Client):**
```bash
npm run dev:all
```

**Or run separately:**

Terminal 1 (Backend):
```bash
npm run dev
```

Terminal 2 (Frontend):
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Usage

1. **Open the application** in your browser
2. **Click and hold** the "பேசு" (Speak) button
3. **Speak your question** in Tamil (e.g., "நெல் பயிர் பற்றி சொல்லுங்கள்")
4. **Release the button** when done speaking
5. The app will:
   - Convert your speech to text
   - Process the query
   - Display the answer
   - Play the Tamil voice response automatically

## API Endpoints

### Speech Processing
- `POST /api/speech/process` - Complete flow (STT → Process → TTS)
- `POST /api/speech/stt` - Speech to Text only
- `POST /api/speech/tts` - Text to Speech only

### Query Processing
- `POST /api/query/process` - Process text query

### Data Retrieval
- `GET /api/data/crops` - Get all crops
- `GET /api/data/pests` - Get all pests
- `GET /api/data/diseases` - Get all diseases
- `GET /api/data/weather` - Get weather information
- `GET /api/data/schemes` - Get government schemes

## Example Queries (Tamil)

- "நெல் பயிர் பற்றி சொல்லுங்கள்"
- "பூச்சி பிரச்சனைகள் என்ன?"
- "வானிலை முன்னறிவிப்பு என்ன?"
- "அரசு திட்டங்கள் பற்றி சொல்லுங்கள்"
- "தக்காளி பயிர் எப்படி வளர்க்க வேண்டும்?"

## Customization

### Adding More Data

Edit `server/scripts/seedDatabase.js` to add more crops, pests, diseases, etc.

### Improving NLP

Modify `server/services/nlpService.js` to:
- Add more keyword patterns
- Integrate with OpenAI GPT for better responses
- Add more sophisticated query understanding

### UI Customization

Edit `client/src/components/VoiceAssistant.js` and CSS files to customize the interface.

## Troubleshooting

### Microphone Permission
- Ensure browser has microphone access
- Check browser settings for site permissions

### Speech Recognition Not Working
- Verify Google Cloud credentials are set correctly
- Check API quotas in Google Cloud Console
- Try using OpenAI Whisper as alternative

### Database Connection Issues
- Verify MongoDB is running
- Check `MONGODB_URI` in `.env`
- Ensure network access if using MongoDB Atlas

## Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Offline mode support
- [ ] Multi-language support
- [ ] Image recognition for pest/disease identification
- [ ] Integration with weather APIs
- [ ] Voice commands for navigation
- [ ] Farmer community features

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please open an issue on the repository.

---

**Built with ❤️ for Tamil farmers**


