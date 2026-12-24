# Anirudh Weds Shantanu
1. Install Node.js 20+, then: npm install
2. Copy .env.example to .env.local and paste your MongoDB Atlas connection string.
3. npm run dev  (open http://localhost:3000)
Deploy: import the folder into Vercel and add MONGODB_URI under Environment Variables. In Atlas, allow Vercel under Network Access.
Replies: Atlas > Browse Collections > rsvps.
Photos: replace files in public/assets (keep names). Add new gallery names in components/Events.tsx.
