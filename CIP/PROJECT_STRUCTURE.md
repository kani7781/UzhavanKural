# 📁 Project Structure Explanation

## 🌾 UzhavanKural - Voice-Based Smart Farming Assistant

This document explains what each folder and file does in the project.

---

## 📂 Root Directory

### Configuration Files
- **`package.json`** - Main project configuration, dependencies, and scripts
  - Defines npm scripts: `dev`, `client`, `dev:all`, `seed`, etc.
  - Lists all server-side dependencies (Express, MongoDB, etc.)

- **`env.example`** - Template for environment variables
  - Shows what configuration options are available
  - Copy this to `.env` and fill in your actual values

- **`README.md`** - Main project documentation
  - Setup instructions, features, usage guide

### Documentation Files
- **`DESIGN_FEATURES.md`** - Design decisions and feature documentation
- **`HOW_TO_RUN.md`** - Step-by-step running instructions
- **`SETUP.md`** - Detailed setup guide
- **`TROUBLESHOOTING.md`** - Common issues and solutions
- **`FREE_ALTERNATIVES.md`** - Free alternatives to paid APIs
- **`FIX_SPEECH_TRANSLATION.md`** - Speech translation troubleshooting
- **`QUERY_DEBUG.md`** - Query processing debugging guide
- **`TAMIL_QUERY_UNDERSTANDING.md`** - How Tamil queries are processed

### Setup Scripts
- **`setup-env.js`** - Helper script to set up environment variables

---

## 📂 `server/` - Backend (Node.js/Express)

The backend handles all server-side logic, API endpoints, database operations, and business logic.

### **`server/index.js`** - Server Entry Point
- Main server file that starts the Express application
- Connects to MongoDB
- Sets up middleware (CORS, JSON parsing)
- Registers all API routes
- Starts listening on port 5000

### **`server/models/`** - Database Models (MongoDB Schemas)

Defines the structure of data stored in MongoDB:

- **`Crop.js`** - Crop information model
  - Fields: name (Tamil/English), season, soilType, waterRequirement, plantingTime, harvestTime, fertilizer, yield, marketPrice
  - Links to pests and diseases

- **`Pest.js`** - Pest information model
  - Fields: name, symptoms, prevention, treatment, organicRemedies
  - Links to affected crops

- **`Disease.js`** - Disease information model
  - Fields: name, symptoms, causes, prevention, treatment, severity
  - Links to affected crops

- **`Weather.js`** - Weather data model
  - Fields: district, temperature, humidity, rainfall, forecast, advisory
  - Links to suitable crops

- **`GovernmentScheme.js`** - Government scheme information model
  - Fields: name, description, eligibility, benefits, applicationProcess, helpline, website

### **`server/routes/`** - API Endpoints

Defines all HTTP API endpoints:

- **`speech.js`** - Speech processing endpoints
  - `POST /api/speech/process` - Complete flow: Audio → Text → Process → Response → Audio
  - `POST /api/speech/stt` - Speech-to-Text only
  - `POST /api/speech/tts` - Text-to-Speech only
  - `POST /api/speech/translate` - Translate text (Tamil ↔ English)

- **`query.js`** - Query processing endpoints
  - `POST /api/query/process` - Process text query and return response with translations
  - Handles Tamil queries, processes them, and returns bilingual responses

- **`data.js`** - Data retrieval endpoints
  - `GET /api/data/crops` - Get all crops
  - `GET /api/data/pests` - Get all pests
  - `GET /api/data/diseases` - Get all diseases
  - `GET /api/data/weather` - Get weather data
  - `GET /api/data/schemes` - Get government schemes

### **`server/services/`** - Business Logic Services

Core functionality services:

- **`speechService.js`** - Speech processing service
  - Handles Speech-to-Text (STT) using:
    - Google Cloud Speech API (if configured)
    - Azure Speech Service (free tier available)
    - OpenAI Whisper API (alternative)
    - Browser-based speech recognition (fallback)
  - Handles Text-to-Speech (TTS) using:
    - Google Cloud Text-to-Speech
    - Azure TTS (free tier available)
    - Browser TTS (fallback)

- **`translationService.js`** - Translation service (NEW - Added for English translations)
  - Translates Tamil to English and vice versa
  - Uses Google Translate API (if configured)
  - Falls back to MyMemory Translation API (free, no API key needed)
  - Handles long text by splitting into chunks

- **`nlpService.js`** - Natural Language Processing service
  - Processes Tamil queries and understands intent
  - Detects query type (crop, pest, disease, weather, fertilizer, scheme)
  - Extracts crop names from queries
  - Generates appropriate responses based on query type
  - Queries database for relevant information

- **`azureSpeechService.js`** - Azure Speech Service integration
  - Alternative speech service using Azure (free tier: 5 hours/month)
  - Handles both STT and TTS

### **`server/scripts/`** - Utility Scripts

- **`seedDatabase.js`** - Database seeding script
  - Populates MongoDB with initial data
  - Seeds 19 crops, 13 pests, 14 diseases, 10 weather records, 10 government schemes
  - Links crops with their common pests and diseases
  - Run with: `npm run seed`

- **`checkSetup.js`** - Setup verification script
  - Checks if all required services are configured
  - Verifies MongoDB connection
  - Validates API keys and credentials

### **`server/cache/`** - Cache Directory
- Stores cached audio files for TTS responses
- Improves performance by avoiding regenerating same audio

---

## 📂 `client/` - Frontend (React.js)

The frontend is a React application that provides the user interface.

### **`client/package.json`** - Frontend Dependencies
- React, React DOM
- Frontend-specific dependencies

### **`client/public/`** - Static Files
- **`index.html`** - Main HTML file
  - Entry point for React app
  - Contains root div where React mounts

### **`client/src/`** - React Source Code

#### **`src/index.js`** - React Entry Point
- Renders the main App component
- Sets up React root

#### **`src/App.js`** - Main App Component
- Root React component
- Sets up routing and main layout
- Imports and renders VoiceAssistant component

#### **`src/App.css`** - App-level Styles
- Global styles for the application

#### **`src/index.css`** - Global CSS
- Base styles, resets, global variables

#### **`src/components/`** - React Components

- **`VoiceAssistant.js`** - Main voice assistant component
  - Handles microphone recording
  - Manages speech recognition (browser or backend)
  - Displays query and response in Tamil and English
  - Plays audio responses
  - Shows loading states and errors
  - Main UI component users interact with

- **`VoiceAssistant.css`** - Component styles
  - Styles for the voice assistant UI
  - Beautiful gradients, animations, responsive design
  - Styles for Tamil and English text sections

#### **`src/utils/`** - Utility Functions

- **`api.js`** - API communication functions
  - `processVoiceQuery()` - Sends audio to backend for processing
  - `textToSpeech()` - Converts text to speech audio
  - `processTextQuery()` - Sends text query to backend
  - `speechToText()` - Converts speech to text
  - Handles API errors and provides user-friendly messages

- **`audioRecorder.js`** - Audio recording utilities
  - `recordAudio()` - Starts recording audio from microphone
  - `stopRecording()` - Stops recording and returns audio blob
  - Handles MediaRecorder API

- **`browserSpeech.js`** - Browser speech recognition utilities
  - `isSpeechRecognitionSupported()` - Checks if browser supports speech recognition
  - `speechToTextBrowser()` - Uses browser's built-in speech recognition (FREE)
  - `textToSpeechBrowser()` - Uses browser's built-in TTS (FREE)
  - Fallback when backend services aren't configured

---

## 🔄 How It All Works Together

### User Flow:

1. **User speaks in Tamil** → Frontend (`VoiceAssistant.js`)
   - Records audio using `audioRecorder.js` or browser speech recognition

2. **Audio sent to backend** → `server/routes/speech.js`
   - Receives audio file via `POST /api/speech/process`

3. **Speech-to-Text** → `server/services/speechService.js`
   - Converts Tamil speech to Tamil text

4. **Translation** → `server/services/translationService.js` (NEW)
   - Translates Tamil query to English

5. **Query Processing** → `server/services/nlpService.js`
   - Understands the query intent
   - Queries database using models
   - Generates Tamil response

6. **Response Translation** → `server/services/translationService.js` (NEW)
   - Translates Tamil response to English

7. **Text-to-Speech** → `server/services/speechService.js`
   - Converts Tamil response to audio

8. **Response sent to frontend** → `client/src/components/VoiceAssistant.js`
   - Displays both Tamil and English text
   - Plays audio response
   - Shows bilingual interface

### Data Flow:

```
User Speech (Tamil)
    ↓
Frontend (VoiceAssistant.js)
    ↓
Backend API (speech.js)
    ↓
Speech Service (speechService.js) → Tamil Text
    ↓
Translation Service (translationService.js) → English Query
    ↓
NLP Service (nlpService.js) → Understands Intent
    ↓
Database Models (models/*.js) → Fetches Data
    ↓
NLP Service → Generates Tamil Response
    ↓
Translation Service → English Response
    ↓
Speech Service → Audio Response
    ↓
Frontend → Displays Bilingual Response + Plays Audio
```

---

## 🗄️ Database Structure

MongoDB database: `uzhavankural`

Collections:
- **crops** - Crop information (19 crops)
- **pests** - Pest information (13 pests)
- **diseases** - Disease information (14 diseases)
- **weathers** - Weather data (10 districts)
- **governmentschemes** - Government schemes (10 schemes)

Relationships:
- Crops ↔ Pests (many-to-many)
- Crops ↔ Diseases (many-to-many)
- Weather ↔ Crops (suitable crops for weather)

---

## 🚀 Key Features Implemented

1. **Voice Input** - Speak in Tamil, get responses
2. **Bilingual Display** - Shows both Tamil and English
3. **Comprehensive Database** - 19 crops, 13 pests, 14 diseases
4. **Weather Information** - 10 districts covered
5. **Government Schemes** - 10 schemes with details
6. **Multiple Speech Options** - Google Cloud, Azure, OpenAI, Browser (all supported)
7. **Translation** - Automatic Tamil ↔ English translation
8. **Responsive UI** - Works on desktop and mobile

---

## 📝 Important Notes

- **Free Options Available**: Browser speech recognition and MyMemory translation work without API keys
- **Database**: Must be seeded before use (`npm run seed`)
- **Environment Variables**: Copy `env.example` to `.env` and configure
- **Hot Reload**: Both frontend and backend support hot reloading during development

---

This structure follows best practices:
- ✅ Separation of concerns (models, routes, services)
- ✅ Reusable components
- ✅ Clear file organization
- ✅ Scalable architecture

