/**
 * Quick Setup Script - Creates .env file automatically
 * Run: node setup-env.js
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setup() {
  console.log('🌾 UzhavanKural - Quick Setup\n');
  console.log('This will create your .env file with the necessary configuration.\n');

  // Check if .env already exists
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const overwrite = await question('.env file already exists. Overwrite? (y/n): ');
    if (overwrite.toLowerCase() !== 'y') {
      console.log('Setup cancelled.');
      rl.close();
      return;
    }
  }

  // Get MongoDB URI
  console.log('\n📦 MongoDB Configuration:');
  console.log('1. Local MongoDB: mongodb://localhost:27017/uzhavankural');
  console.log('2. MongoDB Atlas: Your connection string from Atlas');
  const mongoChoice = await question('Choose option (1 or 2, or press Enter for default): ');
  
  let mongoUri = 'mongodb://localhost:27017/uzhavankural';
  if (mongoChoice === '2') {
    mongoUri = await question('Enter your MongoDB Atlas connection string: ');
  }

  // Get Speech Service Configuration
  console.log('\n🎤 Speech Service Configuration (REQUIRED for voice features):');
  console.log('You need at least ONE of these:');
  console.log('1. Google Cloud (Recommended - Free tier available)');
  console.log('2. OpenAI API (For Speech-to-Text only)');
  console.log('3. Skip for now (voice features won\'t work)');
  
  const speechChoice = await question('Choose option (1, 2, or 3): ');
  
  let googleCreds = '';
  let openaiKey = '';

  if (speechChoice === '1') {
    const credsPath = await question('Enter path to Google Cloud credentials JSON file: ');
    googleCreds = credsPath.trim();
  } else if (speechChoice === '2') {
    const apiKey = await question('Enter your OpenAI API key: ');
    openaiKey = apiKey.trim();
  }

  // Create .env content
  const envContent = `# Server Configuration
PORT=5000

# MongoDB Configuration
MONGODB_URI=${mongoUri}

# Google Cloud Speech-to-Text & Text-to-Speech
# Download credentials JSON from Google Cloud Console
# Set the path to your credentials file
${googleCreds ? `GOOGLE_APPLICATION_CREDENTIALS=${googleCreds}` : '# GOOGLE_APPLICATION_CREDENTIALS=path/to/your/google-credentials.json'}

# OpenAI API (Alternative for Whisper STT)
# Get your API key from https://platform.openai.com/
${openaiKey ? `OPENAI_API_KEY=${openaiKey}` : '# OPENAI_API_KEY=your_openai_api_key_here'}

# Environment
NODE_ENV=development
`;

  // Write .env file
  try {
    fs.writeFileSync(envPath, envContent);
    console.log('\n✅ .env file created successfully!');
    console.log(`📁 Location: ${envPath}\n`);
    
    if (!googleCreds && !openaiKey) {
      console.log('⚠️  WARNING: No speech service configured!');
      console.log('   Voice features will not work until you add:');
      console.log('   - Google Cloud credentials, OR');
      console.log('   - OpenAI API key\n');
    }
    
    console.log('📝 Next steps:');
    console.log('   1. Run: npm run seed (to populate database)');
    console.log('   2. Run: npm run dev (to start backend)');
    console.log('   3. Run: npm run client (to start frontend)');
    console.log('   4. Open: http://localhost:3000\n');
    
  } catch (error) {
    console.error('❌ Error creating .env file:', error.message);
  }

  rl.close();
}

setup().catch(error => {
  console.error('Setup error:', error);
  rl.close();
  process.exit(1);
});


