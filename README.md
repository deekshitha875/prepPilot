# PrepPilot 🚀

> AI-powered placement preparation platform for engineering students.

## Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS v4, Framer Motion, Three.js (React Three Fiber), Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT

## Features
- Multi-platform tracker (LeetCode, Codeforces, HackerRank, GFG)
- SM-2 spaced repetition revision engine
- AI performance intelligence & weakness detection
- Placement readiness score (0–100)
- Solution vault with Monaco Editor
- Mock placement assessments (DSA, DBMS, OS, CN, OOP, Aptitude)
- Personalized daily study planner
- 3D animated UI

## Setup

### 1. Backend
```bash
cd server
# Edit .env — add your MONGO_URI
npm run dev
```

### 2. Frontend
```bash
cd client
npm run dev
```

### 3. MongoDB Atlas (Free)
1. Go to https://cloud.mongodb.com
2. Create free cluster
3. Get connection string
4. Paste in `server/.env` as `MONGO_URI`

## Environment Variables (`server/.env`)
```
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_here
PORT=5000
CLIENT_URL=http://localhost:5173
```

## Project Structure
```
prepPilot/
├── client/          # React frontend
│   └── src/
│       ├── pages/   # All 10 pages
│       ├── components/
│       │   ├── 3d/  # Three.js components
│       │   ├── ui/  # Reusable components
│       │   └── charts/
│       ├── store/   # Zustand state
│       └── services/ # API layer
└── server/          # Express backend
    ├── models/      # MongoDB schemas
    ├── controllers/ # Route handlers
    ├── services/    # Intelligence engine, platform APIs
    └── routes/      # API routes
```