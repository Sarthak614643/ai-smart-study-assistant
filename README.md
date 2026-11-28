# AI-Powered Smart Study & Productivity Assistant

An AI-powered full-stack web application designed to help students simplify their learning process by generating topic-based study notes, creating quizzes, and organizing their study materials through an interactive dashboard.

The application integrates AI capabilities with a web-based platform to provide students with an accessible and organized learning experience.

## Features

- **User Authentication:** User registration, login, and logout functionality.
- **AI-Powered Study Assistance:** Generate explanations and study notes on user-provided topics.
- **Study Note Generation:** Create topic-based notes using AI.
- **Notes Management:** Save, view, and delete generated study notes.
- **AI Quiz Generation:** Generate quizzes to help students practice and test their understanding.
- **Interactive Dashboard:** Access study features and saved notes through a centralized dashboard.
- **Database Integration:** Store user accounts and study notes using MongoDB.

## Tech Stack

**Frontend:** React.js, JavaScript, Vite

**Backend:** Node.js, Express.js

**Database:** MongoDB, MongoDB Atlas, Mongoose

**AI Integration:** OpenRouter API

**API Communication:** Axios

**Authentication:** bcrypt

**Development Tools:** Git, GitHub, VS Code, Thunder Client

## Project Structure

```text
ai-smart-study-assistant/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Note.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Upload.jsx
│   │   └── Quiz.jsx
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── README.md
└── .gitignore
```

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Sarthak614643/ai-smart-study-assistant.git
```

Navigate to the project directory:

```bash
cd ai-smart-study-assistant
```

### 2. Install Frontend Dependencies

From the project root directory, run:

```bash
npm install
```

### 3. Install Backend Dependencies

Navigate to the backend directory:

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Configure the required environment variables for your MongoDB connection and AI API integration.

Example:

```env
MONGODB_URI=your_mongodb_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
```

Replace the placeholder values with your actual credentials.

**Important:** Environment variable names must match the ones used in your backend code. Never commit your `.env` file or expose API keys and database credentials.

### 5. Start the Backend Server

From the backend directory, run:

```bash
node server.js
```

The backend server will start and connect to MongoDB.

### 6. Start the Frontend

Open another terminal in the project root directory and run:

```bash
npm run dev
```

Vite will start the frontend development server and provide a local URL.

Open that URL in your browser to access the application.

## Project Workflow

1. A user registers or logs into the application.
2. The authenticated user accesses the study dashboard.
3. The user enters a topic for which they want study notes.
4. The backend processes the request and communicates with the OpenRouter API.
5. AI-generated study content is returned and displayed on the frontend.
6. The user can save generated notes to the database.
7. Saved notes can be viewed and deleted from the dashboard.
8. Users can also generate quizzes to practice their understanding of a topic.

## Project Status

### Implemented

- User registration and login
- User authentication and logout
- AI-powered topic explanations
- Topic-based study note generation
- Save generated notes
- View saved notes
- Delete saved notes
- AI quiz generation
- Interactive student dashboard
- MongoDB database integration

### In Progress

- Learning progress tracking
- Quiz performance analytics
- Enhanced study management functionality

### Future Enhancements

- Personalized study recommendations
- Study scheduling and deadline reminders
- Advanced learning analytics
- Improved quiz evaluation and performance tracking
- NLP-based text processing and analysis

## Security

- Environment variables are used to configure sensitive credentials.
- API keys and database connection credentials should not be exposed publicly.
- The `.env` file is excluded from version control through `.gitignore`.

## Author

**Sarthak Goyal**

GitHub: [Sarthak614643](https://github.com/Sarthak614643)
