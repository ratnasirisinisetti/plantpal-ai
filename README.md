# PlantPal AI 🌱  

PlantPal AI is a complete, full-stack web application designed for hackathons. It uses Google's multi-modal **Gemini Vision AI** to identify plants, diagnose diseases/deficiencies, and generate personalized, expert care plans (watering frequency, sunlight levels, fertilizer suggestions, and pro-tips). It maintains a persistent scan history for users to track their horticultural companions over time.

---

## Key Features

1. **Intelligent Identification & Analysis**: Upload or drop an image of a plant to identify the species (both common and scientific names) and instantly assess if it is healthy or requires attention.
2. **Pathological Diagnosis**: Scans leaves for spot damage, discoloration, pests, or wilting. Returns the disease/deficiency name, details of what caused it, how to remedy it, and a calibrated severity level (Low, Medium, High).
3. **Adaptive Care Guide**: Formulates custom care protocols including:
   - Specific watering instructions.
   - Sunlight exposure parameters.
   - Ideal fertilizer blends.
   - Vital pro-tips for longevity.
4. **Scan History**: Keeps a historical record of all scanned plants. Users can search by plant name, filter by health condition, view detailed analysis, and delete old scans.
5. **Fluid Responsive UI**: Built with a custom forest green palette, gradient glassmorphism cards, and micro-animations, fully optimized for mobile and desktop viewports.

---

## Folder Structure

```
plantpal-ai/
├── package.json              # Root script runner (runs frontend/backend simultaneously)
├── README.md                 # Project guide & deployment manual
├── backend/                  # Node.js + Express API
│   ├── package.json
│   ├── .env.example          # Environment setup template
│   ├── server.js             # Main server & route controller
│   ├── services/
│   │   ├── dbService.js      # Local JSON-based history database
│   │   └── geminiService.js  # Multimodal Gemini Vision AI integration
│   ├── uploads/              # Uploaded images (created on runtime)
│   └── data/
│       └── history.json      # Scan records store (created on runtime)
└── frontend/                 # Vite + React Client
    ├── package.json
    ├── index.html
    ├── tailwind.config.js    # Tailwind layout customizations
    ├── postcss.config.js
    ├── vite.config.js        # API dev routing proxy
    └── src/
        ├── main.jsx
        ├── App.jsx           # Tab navigator & state controller
        ├── index.css         # Styling system & animations
        ├── components/
        │   ├── Navbar.jsx         # Glass header navigation
        │   ├── HeroSection.jsx    # Project intro & features
        │   ├── ImageUploader.jsx  # Drag & drop upload + scan animations
        │   ├── AnalysisResult.jsx # Diagnosis stats & confetti bursts
        │   └── HistoryList.jsx    # Searchable list of past scans
        └── utils/
            └── api.js        # API caller client
```

---

## Prerequisites

Before running the application, make sure you have:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- A **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

---

## Local Setup Instructions

### 1. Clone or Open Project
Navigate to the root directory `plantpal-ai`.

### 2. Configure Environment Variables
Inside the `backend/` directory, copy the `.env.example` file to `.env`:
```bash
cp backend/.env.example backend/.env
```
Open `backend/.env` and insert your Gemini API key:
```env
PORT=5000
GEMINI_API_KEY=your_actual_api_key_here
GEMINI_MODEL=gemini-1.5-flash
```

### 3. Install All Dependencies
From the root directory, run the install script to automatically fetch packages for the root, frontend, and backend folders:
```bash
npm run install:all
```

### 4. Run the Application
Start the development servers for both the frontend and backend in one command:
```bash
npm run dev
```

- **Frontend client** will launch on: [http://localhost:3000](http://localhost:3000)
- **Backend API server** will run on: [http://localhost:5000](http://localhost:5000)

*The frontend is configured with a proxy, so all API calls to `/api/*` and `/uploads/*` are automatically forwarded to the backend in development.*

---

## How it Works Under the Hood

1. **File Upload**: The frontend `ImageUploader` sends a file to the backend Express server via a `POST /api/analyze` request.
2. **Local Storage**: The backend saves the image to the `backend/uploads/` directory, assigning it a unique UUID file name.
3. **AI Vision Query**: The backend `geminiService` converts the image to a base64 buffer and fires a query to Google's `@google/generative-ai` SDK.
4. **Structured JSON Output**: The AI prompt mandates response matching a custom JSON schema. Gemini performs character/texture recognition and returns a clean JSON block.
5. **Persistence**: The backend merges the AI response with a unique ID, scan timestamp, and image URL. It records this complete scan object inside `backend/data/history.json` before sending it back to the client.

---

## Deployment Guide

For hackathon submissions, deploying the app online makes it accessible for judges.

### Deploying the Backend (e.g., Render, Railway)
1. Push your project to a GitHub repository.
2. Create a new Web Service on **Render** (or Railway).
3. Set the root directory of the web service to `backend`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add your Environment Variable:
   - `GEMINI_API_KEY`: `your_google_ai_studio_api_key`
   - `PORT`: `5000` (or leave default)

### Deploying the Frontend (e.g., Vercel, Netlify)
1. Create a new project on **Vercel** pointing to the same GitHub repository.
2. Set the root directory to `frontend`.
3. Framework Preset: `Vite`
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Since the frontend in production will point to your deployed backend instead of the local dev proxy, you will need to update the `BASE_URL` in `frontend/src/utils/api.js` to your deployed backend's URL. E.g.:
   ```javascript
   const BASE_URL = 'https://your-plantpal-backend.onrender.com';
   ```
   *Tip: You can use an environment variable (`import.meta.env.VITE_API_URL`) to toggle this dynamically!*
