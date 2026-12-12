# ✱ AI Chatbot

A full stack AI chatbot with a landing page, guest mode, user accounts, saved chat history, shareable chat links and voice input. Powered by Google Gemini.

## Features

- **Landing page** with a live chat preview
- **Guest mode**: chat without logging in (history is not saved)
- **Signup / Login** with email (JWT authentication, bcrypt password hashing)
- **Forgot / reset password** with expiring, hashed reset tokens
- **Chat history** saved per user in MongoDB
- **Share chat**: create a read-only link to a chat snapshot (expires in 30 days)
- **Voice input** in English and Tamil (Web Speech API, Chrome / Edge)
- **Rate limiting** on the guest endpoint
- **Auto retry** when the Gemini API is busy (503 / 429)
- Dark purple UI, responsive layout

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| AI | Google Gemini API (`@google/genai`) |

## Project Structure

```
ai-chatbot/
├── client/                 # React frontend
│   └── src/
│       ├── App.jsx
│       ├── Landing.jsx
│       ├── Auth.jsx
│       ├── Chat.jsx
│       ├── SharedChat.jsx
│       └── App.css
└── server/                 # Express backend
    ├── middleware/auth.js
    ├── models/             # User, Chat, SharedChat
    ├── routes/             # auth, chat, share
    ├── .env.example
    └── server.js
```

## Run Locally

### Prerequisites
- Node.js
- MongoDB (local) or a MongoDB Atlas connection string
- A Gemini API key from [Google AI Studio](https://aistudio.google.com)

### 1. Server

```bash
cd server
npm install
```

Create a `.env` file (see `.env.example`):

```
GEMINI_API_KEY=your_gemini_api_key
MONGO_URI=mongodb://127.0.0.1:27017/ai-chatbot
JWT_SECRET=any_long_random_string
```

Start the server:

```bash
node server.js
```

### 2. Client

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | No | Create an account |
| POST | `/api/auth/login` | No | Login, returns a JWT |
| POST | `/api/auth/forgot-password` | No | Create a password reset link |
| POST | `/api/auth/reset-password` | No | Set a new password |
| POST | `/api/chat/guest` | No | Guest chat (rate limited) |
| GET | `/api/chat/history` | Yes | Load saved chat |
| POST | `/api/chat` | Yes | Send a message and save it |
| DELETE | `/api/chat/history` | Yes | Clear saved chat |
| POST | `/api/share` | Yes | Create a shareable link |
| GET | `/api/share/:id` | No | View a shared chat |

## Security Notes

- Passwords are hashed with bcrypt and never stored in plain text
- Password reset tokens are stored hashed and expire in 15 minutes
- API keys and secrets live in `.env`, which is excluded from Git
- The guest endpoint is rate limited to protect the API quota

## Roadmap

- [ ] Deploy (Vercel + Render + MongoDB Atlas)
- [ ] Send reset links by email
- [ ] Multiple chats per user
- [ ] Markdown rendering for AI replies

## Author

Built by [abarnamabar](https://github.com/abarnamabar)
