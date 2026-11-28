import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Quiz() {
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Generate quiz from backend
  const handleGenerateQuiz = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic first.");
      return;
    }

    setLoading(true);
    setError("");
    setQuestions([]);
    setAnswers({});
    setSubmitted(false);

    try {
      const res = await fetch("http://localhost:5000/generate-quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to generate quiz");
      }

      setQuestions(data.questions);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Select an answer
  const handleAnswerSelect = (questionIndex, option) => {
    if (submitted) return;

    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: option,
    }));
  };

  // Calculate score
  const score = questions.reduce((total, question, index) => {
    return total + (answers[index] === question.correctAnswer ? 1 : 0);
  }, 0);

  const percentage =
    questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  // Submit quiz
  const handleSubmit = () => {
    if (Object.keys(answers).length !== questions.length) {
      setError("Please answer all questions before submitting.");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  // Reset quiz
  const handleReset = () => {
    setQuestions([]);
    setAnswers({});
    setSubmitted(false);
    setError("");
    setTopic("");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-3xl mx-auto">

          {/* Page heading */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">
              AI Quiz Generator
            </h1>
            <p className="text-gray-600 mt-2">
              Generate quizzes on any topic and test your knowledge.
            </p>
          </div>

          {/* Topic input */}
          <div className="bg-white p-6 rounded-xl shadow mb-6">
            <label className="block font-semibold mb-2">
              Enter Quiz Topic
            </label>

            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. DBMS, Python, Machine Learning"
              disabled={loading}
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={handleGenerateQuiz}
              disabled={loading}
              className="mt-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-5 py-3 rounded-lg font-semibold w-full"
            >
              {loading ? "Generating Quiz..." : "Generate Quiz"}
            </button>

            {loading && (
              <p className="text-blue-600 text-center mt-3">
                AI is preparing your questions. Please wait...
              </p>
            )}

            {error && (
              <p className="text-red-600 mt-3">
                {error}
              </p>
            )}
          </div>

          {/* Quiz questions */}
          {questions.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  Quiz: {topic}
                </h2>

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {questions.length} Questions
                </span>
              </div>

              {questions.map((question, questionIndex) => (
                <div
                  key={questionIndex}
                  className="bg-white p-6 rounded-xl shadow mb-5"
                >
                  <h3 className="font-semibold text-lg mb-4">
                    {questionIndex + 1}. {question.question}
                  </h3>

                  <div className="space-y-3">
                    {question.options.map((option, optionIndex) => {
                      const selected = answers[questionIndex] === option;
                      const correct = option === question.correctAnswer;

                      let optionStyle =
                        "border-gray-300 hover:border-blue-500 hover:bg-blue-50";

                      if (selected && !submitted) {
                        optionStyle =
                          "border-blue-600 bg-blue-50 text-blue-800";
                      }

                      if (submitted && correct) {
                        optionStyle =
                          "border-green-500 bg-green-50 text-green-800";
                      }

                      if (submitted && selected && !correct) {
                        optionStyle =
                          "border-red-500 bg-red-50 text-red-800";
                      }

                      return (
                        <button
                          key={optionIndex}
                          onClick={() =>
                            handleAnswerSelect(questionIndex, option)
                          }
                          disabled={submitted}
                          className={`w-full text-left border rounded-lg p-3 transition ${optionStyle} ${
                            submitted ? "cursor-default" : "cursor-pointer"
                          }`}
                        >
                          <span className="font-medium mr-2">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          {option}

                          {submitted && correct && (
                            <span className="ml-2 text-green-600 font-semibold">
                              ✓ Correct
                            </span>
                          )}

                          {submitted && selected && !correct && (
                            <span className="ml-2 text-red-600 font-semibold">
                              ✗ Your answer
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation after submission */}
                  {submitted && (
                    <div className="mt-4 bg-gray-50 border rounded-lg p-4">
                      <p className="font-semibold text-gray-800">
                        Explanation
                      </p>
                      <p className="text-gray-700 mt-1">
                        {question.explanation}
                      </p>
                    </div>
                  )}
                </div>
              ))}

              {/* Submit and results */}
              {!submitted ? (
                <button
                  onClick={handleSubmit}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold w-full"
                >
                  Submit Quiz
                </button>
              ) : (
                <div className="bg-white rounded-xl shadow p-6 text-center">
                  <h2 className="text-2xl font-bold text-gray-800">
                    Quiz Completed!
                  </h2>

                  <p className="text-4xl font-bold text-blue-600 my-4">
                    {score} / {questions.length}
                  </p>

                  <p className="text-lg text-gray-700">
                    Your Score: {percentage}%
                  </p>

                  <p className="mt-2 text-gray-600">
                    {percentage >= 80
                      ? "Excellent work! 🎉"
                      : percentage >= 50
                      ? "Good job! Keep practicing. 💪"
                      : "Keep learning and try again! 📚"}
                  </p>

                  <button
                    onClick={handleReset}
                    className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
                  >
                    Generate Another Quiz
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}