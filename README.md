# CreditHealth

AI-powered Credit Score Tracker & Financial Health Assistant

This workspace contains a minimal scaffold for the CreditHealth project.

Structure (initial):
- backend/ - Express backend (mock prediction endpoint, auth)
- index.js - existing placeholder

Quickstart (backend):
1. cd backend
2. npm install
3. cp .env.example .env (edit if needed)
4. npm run dev (requires nodemon) or npm start

Notes & Next steps:
- Add the frontend (Vite + React) in a `frontend/` folder.
- Implement real AI microservice and wire it to `/api/prediction`.
- Add database models for accounts, loans, transactions, reminders.
- Add tests and CI/CD pipeline.

Roadmap: see project brief.
# Copy this to .env and fill values
MONGO_URI=mongodb://localhost:27017/credithealth
JWT_SECRET=change_this_to_a_strong_secret
PORT=4000

