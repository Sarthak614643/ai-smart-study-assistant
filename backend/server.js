require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcrypt");
const axios = require("axios");
const Note = require("./models/Note");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB Connected ✅"))
.catch((err) => console.log(err));


// ✅ SIGNUP API
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword
    });

    await newUser.save();

    res.send("User registered successfully ✅");
  } catch (error) {
    res.status(500).send("Error saving user");
  }
});


// ✅ LOGIN API (WITH DEBUG 🔥)
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    console.log("USER FOUND 👉", user); // ✅ DEBUG LINE

    if (!user) {
      return res.status(401).send("Invalid credentials ❌");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    console.log("PASSWORD MATCH 👉", isMatch); // ✅ DEBUG

    if (isMatch) {
      res.send("Login successful ✅");
    } else {
      res.status(401).send("Invalid credentials ❌");
    }

  } catch (error) {
    res.status(500).send("Error logging in");
  }
});


// ✅ AI API
app.post("/ai", async (req, res) => {
  try {
    const { topic } = req.body;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "meta-llama/llama-3.1-8b-instruct",
        messages: [
          {
            role: "user",
            content: `Explain ${topic} in simple words`
          }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const result = response.data.choices[0].message.content;

    // ✅ SAVE NOTE
    const newNote = new Note({
      topic,
      content: result
    });

    await newNote.save();

    res.send(result);

  } catch (error) {
    console.log("FULL ERROR 👉", error.response?.data || error.message);
    res.status(500).send("AI error");
  }
});


// ✅ GET NOTES
app.get("/notes", async (req, res) => {
  try {
    const notes = await Note.find().sort({ _id: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).send("Error fetching notes");
  }
});

// ✅ DELETE NOTE
app.delete("/notes/:id", async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);

    if (!deletedNote) {
      return res.status(404).send("Note not found");
    }

    res.send("Note deleted successfully");
  } catch (error) {
    console.log("Delete error:", error.message);
    res.status(500).send("Error deleting note");
  }
});



/* =========================
   AI QUIZ GENERATION API
========================= */

app.post("/generate-quiz", async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic || !topic.trim()) {
      return res.status(400).json({
        message: "Please provide a topic"
      });
    }

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "meta-llama/llama-3.1-8b-instruct",
        messages: [
          {
            role: "system",
            content: `You are an educational quiz generator.
Generate exactly 5 multiple-choice questions about the given topic.

Each question must have:
- A question
- Exactly 4 options
- correctAnswer (must exactly match one of the 4 options)
- A short explanation

Return ONLY valid JSON in this exact structure:
{
  "questions": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": "Option A",
      "explanation": "Explanation"
    }
  ]
}

Do not include markdown, code fences, or text outside the JSON.`
          },
          {
            role: "user",
            content: `Generate a quiz about: ${topic}`
          }
        ],
        temperature: 0.4
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const aiContent = response.data.choices[0].message.content;

    // Convert AI response into JSON
    const cleanedContent = aiContent
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const quizData = JSON.parse(cleanedContent);

    // Basic validation
    if (
      !quizData.questions ||
      quizData.questions.length !== 5 ||
      quizData.questions.some(
        (q) =>
          !q.question ||
          !Array.isArray(q.options) ||
          q.options.length !== 4 ||
          !q.correctAnswer ||
          !q.explanation ||
          !q.options.includes(q.correctAnswer)
      )
    ) {
      throw new Error("AI returned an invalid quiz format");
    }

    res.json({
      topic,
      questions: quizData.questions
    });

  } catch (error) {
    console.log(
      "QUIZ GENERATION ERROR 👉",
      error.response?.data || error.message
    );

    res.status(500).json({
      message: "Failed to generate quiz. Please try again."
    });
  }
});


// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});


// ✅ START SERVER
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});