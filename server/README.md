# AI Chatbot

Full stack AI chatbot with a landing page, guest mode, user accounts, saved chat history and shareable chat links.

## Features
- Landing page, guests can chat without logging in
- Signup / Login with email (JWT authentication, bcrypt password hashing)
- Forgot / reset password
- Chat history saved per user in MongoDB
- Share a chat as a read-only link (expires in 30 days)
- Rate limiting on the guest endpoint
- AI replies powered by Google Gemini API

## Tech Stack
React (Vite), Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Gemini API

## Run locally

Server:
cd server
npm install
Create a .env file (see .env.example)
node server.js

Client:
cd client
npm install
npm run dev