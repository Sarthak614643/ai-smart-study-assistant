# AI-Powered Smart Study & Productivity Assistant

An AI-powered web application designed to help students organize their study activities, manage notes, and enhance their learning experience.

## Features

- User registration and login
- AI-powered study assistance
- Notes management
- Quiz functionality
- Student dashboard
- Organized study workflow

## Tech Stack

**Frontend:** React.js, JavaScript, Vite

**Backend:** Node.js, Express.js

**Database:** MongoDB

**AI Integration:** OpenRouter API

## Project Structure

```text
ai-smart-study-assistant/
├── backend/
│   ├── models/
│   ├── server.js
│   ├── package.json
│   └── .env
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── README.md
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sarthak614643/ai-smart-study-assistant.git
cd ai-smart-study-assistant
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `backend` directory and configure the required MongoDB connection URI and AI API key.

Do not upload the `.env` file or expose credentials.

### 5. Run the backend

From the backend directory:

```bash
node server.js
```

### 6. Run the frontend

Open another terminal in the project root directory and run:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Security

API keys, database credentials, and environment variables are excluded from the repository.

## Author

Sarthak Goyal