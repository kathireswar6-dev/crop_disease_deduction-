# 🌾 Smart Uzhavan - Crop Disease Detection App

A comprehensive crop disease detection and management system using machine learning.

## 📋 Features

- 🔍 **Crop Disease Diagnosis** - AI-powered disease detection from crop images
- 🌱 **Smart Crop Recommendation** - Suggests best crops based on soil conditions
- 💊 **Treatment Information** - Detailed treatment plans for detected diseases
- 🏛️ **Government Schemes** - Information about farming schemes and subsidies
- 📖 **Learning Resources** - Farming guides and best practices

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Python 3.8+
- Firebase account
- OpenAI API key (optional, for AI features)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/crop-disease-app.git
cd crop-disease-app
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd backend
pip install -r requirements.txt
cd ..
```

4. **Setup Environment Variables**

**Frontend:** Create `.env` file in root directory:
```bash
cp .env.example .env
```

Fill in your Firebase credentials:
```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

**Backend:** Create `backend/.env` file:
```bash
cd backend
cp .env.example .env
```

Add your OpenAI API key (if using AI features):
```env
OPENAI_API_KEY=your_openai_key
```

### Running the Application

1. **Start the backend server** (in terminal 1)
```bash
cd backend
python app.py
```

2. **Start the frontend** (in terminal 2)
```bash
npm start
```

The app will run on `http://localhost:3000`

## 📁 Project Structure

```
crop-disease-app/
├── backend/              # Python Flask backend
│   ├── app.py           # Main Flask application
│   ├── Models/          # ML models (not in git)
│   └── requirements.txt # Python dependencies
├── src/                 # React frontend source
│   ├── components/      # React components
│   ├── firebase.js      # Firebase configuration
│   └── App.js          # Main app component
├── public/              # Static assets
└── tools/               # Utility scripts
```

## 🔒 Security Notes

⚠️ **IMPORTANT:** Never commit the following files:
- `.env` - Contains your API keys
- `backend/.env` - Contains backend secrets
- `node_modules/` - Dependencies
- `backend/Models/` - Large ML model files
- `.firebase/` - Firebase config

These are already added to `.gitignore`

## 🛠️ Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Firebase for authentication
- TensorFlow for ML models
- React for frontend framework
- Create React App for project bootstrapping

