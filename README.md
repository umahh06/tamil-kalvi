# தமிழ் கல்வி | Tamil Kalvi
> **A Premier Gamified Educational Platform for Children to Master Tamil Letters, Pronunciation, and Cultural Heritage.**

Tamil Kalvi (தமிழ் கல்வி) is a full-stack, production-quality educational web application designed for young children, schools, corporate CSR programs, and global investors. It blends modern, refined edtech aesthetics (inspired by Duolingo and Khan Academy Kids) with rich Tamil cultural motifs (Kolam geometric patterns, temple-border dividers, traditional landscapes, and ancient poetry).

---

## 🌟 Key Features

### 1. 🗣️ "தமிழ் எழுத்துக்கள் கற்போம்" (Tamil Letters Voice Mastery)
- **All 247 Tamil Letters Catalog**:
  - **உயிரெழுத்துக்கள் (12)**: Vowels (அ, ஆ, இ, ஈ, உ, ஊ, எ, ஏ, ஐ, ஒ, ஓ, ஔ)
  - **மெய்யெழுத்துக்கள் (18)**: Consonants (க், ங், ச், ஞ், ட், ண், த், ந், ப், ம், ய், ர், ல், வ், ழ், ள், ற், ன்)
  - **உயிர்மெய்யெழுத்துக்கள் (216)**: Combined Syllables (க, கா, கி, கீ...)
  - **ஆயுத எழுத்து (1)**: Unique Special Letter (ஃ)
- **Large Letter Display**: Clean, high-legibility cards with 120px+ font sizing.
- **Real-Time Voice Pronunciation & Recognition**:
  - Web Speech API (`SpeechRecognition` + `SpeechSynthesis` with `ta-IN` locale).
  - Smart child-friendly pronunciation validation (Unicode NFC normalization, Latin transliteration, and Levenshtein fuzzy phonetic matching with a lenient 60%+ tolerance).
  - **Progressive Locking**: The next letter remains locked until the child successfully pronounces the current letter.
  - **"Listen & Repeat" Help Mode**: Triggered automatically after 3 failed attempts to guide the child step-by-step.
  - **Backend Fallback STT**: Seamless automatic fallback to backend speech recognition via `POST /api/speech/recognize-json` if the browser speech engine is unavailable.

### 2. 🌾 Ancient Tamil Landscapes (ஐந்திணைக் கல்வி)
Three complete sections featuring 18 distinct games and 5 progressive difficulty levels each (90 total game levels):
- **மருதம் (Marutham - Agriculture & Fields)**:
  1. *Identify the Crops* (பயிர்களை அடையாளம் காண்க)
  2. *Match Animals with Names* (விலங்குகளைப் பெயருடன் பொருத்துக)
  3. *Fruits & Vegetables* (முக்கனி மற்றும் காய்கறிகள்)
  4. *Farming Puzzles* (உழவு நிலைப் புதிர்கள் - chronological sequence)
  5. *Picture Identification* (வேளாண் கருவிகள்)
  6. *Memory Matching* (நினைவாற்றல் ஜோடிப் பொருத்தம்)
- **நெய்தல் (Neithal - Coastal & Marine Life)**:
  1. *Identify Sea Animals* (கடல் வாழ் உயிரினங்கள்)
  2. *Match Fish with Names* (மீன்களைப் பெயருடன் பொருத்துக)
  3. *Boats & Marine Objects* (கட்டுமரம், நங்கூரம், கலங்கரை விளக்கம்)
  4. *Ocean Puzzles* (முத்துக் குளித்தல், உப்பளம் மற்றும் பாய்மரப் புதிர்கள்)
  5. *Find the Correct Picture* (சரியான படத்தைக் கண்டறிக)
  6. *Memory Matching* (கடல் நினைவாற்றல் விளையாட்டு)
- **பாலை (Paalai - Desert & Dunes)**:
  1. *Identify Desert Animals* (ஒட்டகம், தேள், பருந்து, பச்சோந்தி)
  2. *Find Objects in the Desert* (கள்ளி, சோலை, பேரீச்சை, கானல் நீர்)
  3. *Picture-Based Quiz* (சூரியன், மணல் புயல், வணிகக் குழு)
  4. *Word Matching* (சொல் பொருத்துக)
  5. *Complete the Missing Letters* (விடுபட்ட எழுத்துக்களை நிரப்புக)
  6. *Puzzle Challenges* (பாலை புதிர் சவால்கள்)

### 3. 🏆 Gamification & Rewards
- **1 to 3 Star Ratings**: Calculated server-side based on gameplay accuracy (90%+ = 3 stars, 70%+ = 2 stars, 50%+ = 1 star).
- **Gold Token Economy**: Earn tokens for completing levels, pronunciation milestones, and perfect score bonuses.
- **Badges & Achievements**:
  - *First Step* (முதல் அடி), *Star Collector* (10 Stars), *Star Champion* (50 Stars), *Century Saver* (100 Tokens)
  - *Marutham Guardian*, *Neithal Explorer*, *Paalai Conqueror*
  - *Uyir Scholar* (12 Uyir letters), *Mei Scholar* (18 Mei letters), *Tamil Kalvi Champion*
- **Recharts Analytics**: Interactive bar charts comparing section level completion and overall circular progress ring.
- **Celebratory Confetti & Sound**: Instant Web Audio API synthesizers for chimes, fanfares, and coin sounds with zero audio asset latency.

### 4. 🛡️ Child Safety & Teacher / Parent Controls
- **Zero Sensitive Data**: Child profiles only store a display name, selected Tamil animal avatar (Tiger, Elephant, Peacock, Parrot, Deer), and age.
- **Parent PIN Protection**: Optional 4-digit PIN to prevent accidental progress deletion.
- **Accessibility**: Light/Dark mode toggle, Reduce Motion mode, and sound toggle.

---

## 🛠️ Architecture & Tech Stack

```
Tamil Learning & Gamification/
├── backend/
│   ├── app/
│   │   ├── core/         # Settings, MongoDB & local fallback DB manager
│   │   ├── models/       # Pydantic v2 schemas (User, Progress, Rewards, Letter)
│   │   ├── routes/       # API endpoints (users, progress, rewards, letters, dashboard, speech)
│   │   ├── services/     # Gamification engine, Letter validation, Speech STT
│   │   ├── tests/        # Pytest test suite
│   │   └── main.py       # FastAPI application entrypoint
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/   # Common buttons, cards, stat cards, progress ring, game engines
│   │   ├── context/      # AuthContext, SoundContext, ProgressContext
│   │   ├── data/         # Marutham, Neithal, Paalai & 247 Tamil Letters data
│   │   ├── pages/        # Dashboard, SectionPage, LevelMapPage, GamePage, LettersPage, Rewards
│   │   ├── services/     # API client with automatic offline cache fallback
│   │   ├── utils/        # Web Audio synthesizer, Tamil Speech recognition
│   │   └── tests/        # Vitest test suite
│   ├── tailwind.config.js
│   └── package.json
└── README.md
```

- **Frontend**: React 19, Vite 8, Tailwind CSS v3, Framer Motion, React Router v7, Lucide Icons, Recharts, Canvas Confetti.
- **Backend**: Python 3.14 / 3.11+, FastAPI, Pydantic v2, Uvicorn, Motor (MongoDB).
- **Database**: MongoDB with automatic persistent local JSON database fallback when MongoDB server is not running.
- **Testing**: Pytest (backend) and Vitest (frontend).

---

## 🚀 Running the Application Locally

### 1. Prerequisites
- **Node.js** (v18+ or v24)
- **Python** (v3.10+)

### 2. Start the Backend API Server
```powershell
# Navigate to backend directory
cd backend

# Create and activate virtual environment (if not already created)
python -m venv venv
.\venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run backend API server
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```
The FastAPI backend will start at `http://127.0.0.1:8000`. You can inspect the interactive OpenAPI documentation at `http://127.0.0.1:8000/docs`.

### 3. Start the Frontend Development Server
In a second terminal window:
```powershell
# Navigate to frontend directory
cd frontend

# Install npm packages
npm install

# Launch Vite dev server
node ./node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5173
```
Open your browser to:
👉 **`http://127.0.0.1:5173/`**

---

## 🧪 Running the Automated Test Suites

### Backend Unit Tests (Pytest)
```powershell
cd backend
.\venv\Scripts\python -m pytest
```
*Tests star scoring boundaries, token bonuses, string normalization, and phonetic similarity.*

### Frontend Unit Tests (Vitest)
```powershell
cd frontend
node ./node_modules/vitest/vitest.mjs run
```
*Tests Levenshtein similarity, smart speech recognition fallback, and verifies all 247 Tamil letters catalog.*

---

## 📝 How to Add New Content

### Adding Questions to an Existing Game
Open `frontend/src/data/maruthamData.js`, `neithalData.js`, or `paalaiData.js`:
```javascript
{
  id: "mc_new",
  question: "What is this fruit?",
  questionTa: "இந்த பழத்தின் பெயர் என்ன?",
  image: "🍎",
  audioText: "ஆப்பிள்",
  hint: "Red sweet fruit.",
  hintTa: "சிவப்பு நிற பழம்.",
  correctAnswer: "ஆப்பிள் (Apple)",
  options: ["ஆப்பிள் (Apple)", "மாம்பழம் (Mango)", "கொய்யா (Guava)", "வாழை (Banana)"]
}
```

### Adding New Badges
Open `backend/app/services/gamification_service.py` and append your badge dictionary to `AVAILABLE_BADGES`:
```python
{
    "id": "speed_reader",
    "title": "Speed Reader",
    "title_ta": "வேகப் படிப்பாளர்",
    "description": "Complete 5 levels in under 3 minutes",
    "description_ta": "3 நிமிடங்களுக்குள் 5 நிலைகளை முடித்தீர்கள்",
    "icon": "⚡",
    "category": "milestone"
}
```

---

## 🌐 Production Deployment

### Frontend (Vercel / Netlify)
1. Build the production bundle:
   ```bash
   cd frontend
   npm run build
   ```
2. The output directory is `frontend/dist`.
3. Set the environment variable `VITE_API_URL` to point to your live backend domain.

### Backend (Render / Railway / Docker)
1. Set environment variables in your cloud provider:
   ```env
   MONGODB_URI="mongodb+srv://<user>:<password>@cluster0.mongodb.net/tamil_kalvi_db?retryWrites=true&w=majority"
   DATABASE_NAME="tamil_kalvi_db"
   STT_PROVIDER="google" # or "azure" / "mock"
   SECRET_KEY="your-production-secret-key"
   DEFAULT_PARENT_PIN="1234"
   ```
2. Start command:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port $PORT
   ```

---

## 🏆 Demonstration Walkthrough for Corporate & School Presentations

1. **Home Dashboard**:
   - Show child welcome banner with greeting `வணக்கம்! இளவேந்தன்`.
   - Highlight the 4 stat cards (Total Stars, Gold Tokens, Completed Levels, and Overall Progress).
   - Show the 4 large section cards with live progress bars and Tamil cultural motifs.
2. **Tamil Letters Voice Learning (`/letters`)**:
   - Highlight the 120px+ large letter display card for `அ`.
   - Tap the speaker icon to hear authentic pronunciation.
   - Tap the microphone button to test child voice recognition.
   - Explain how pronunciation validation accepts single letters, transliterations, and example words with child-friendly phonetic tolerance.
   - Show how the next letter remains locked until the current letter is mastered.
3. **Landscape Games (`/section/marutham`)**:
   - Open Marutham and show the 6 games: crops, animals, farming puzzles, and memory matching.
   - Enter Level 1 of *Identify the Crops* and demonstrate the question card, hint mechanism, and instant bilingual feedback.
   - Complete the level to trigger the **Result Modal** with star rating, token reward, and celebratory confetti burst!
4. **Rewards & Badges Dashboard (`/rewards`)**:
   - View the overall mastery ring and Recharts comparative bar chart across landscapes.
   - Browse the badge showcase displaying unlocked medals and unlock criteria for locked ones.
5. **Parent & Teacher Controls (`/profile`)**:
   - Demonstrate avatar switching (Tiger, Elephant, Peacock, Parrot, Deer).
   - Show sound toggle, dark mode, reduce motion toggle, and the PIN-protected reset feature.

---
© 2026 Tamil Kalvi (தமிழ் கல்வி). Built with passion for Tamil education and cultural preservation.
