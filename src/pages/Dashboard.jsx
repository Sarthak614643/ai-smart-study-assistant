
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  // STATES
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  // PROTECT DASHBOARD
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      navigate("/");
    }
  }, [navigate]);

  // LOAD NOTES
  useEffect(() => {
    fetchNotes();
  }, []);

  // FETCH NOTES
  const fetchNotes = async () => {
    try {
      const res = await fetch("http://localhost:5000/notes");
      const data = await res.json();
      setNotes(data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  // AI GENERATION
  const handleAI = async () => {
    try {
      const res = await fetch("http://localhost:5000/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ topic })
      });

      const data = await res.text();
      setResult(data);

      // REFRESH SAVED NOTES
      fetchNotes();

    } catch (error) {
      console.error("AI Error:", error);
    }
  };

  // DELETE NOTE
  const handleDeleteNote = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `http://localhost:5000/notes/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!res.ok) {
        throw new Error("Failed to delete note");
      }

      // REMOVE NOTE FROM FRONTEND
      setNotes((prevNotes) =>
        prevNotes.filter((note) => note._id !== id)
      );

      // CLOSE MODAL IF DELETED NOTE IS OPEN
      if (selectedNote && selectedNote._id === id) {
        setSelectedNote(null);
      }

      alert("Note deleted successfully!");

    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete note. Please try again.");
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">
          Dashboard
        </h1>

        {/* LOGOUT */}
        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}
          className="bg-red-500 text-white px-4 py-2 rounded mb-4"
        >
          Logout
        </button>

        {/* AI SECTION */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Enter topic (e.g. Machine Learning)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="border p-2 w-full mb-2"
          />

          <button
            onClick={handleAI}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Generate Notes
          </button>

          <div className="mt-4 p-4 bg-gray-100 rounded whitespace-pre-wrap">
            {result}
          </div>
        </div>

        {/* SAVED NOTES */}
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-4">
            Saved Notes
          </h2>

          {notes.length === 0 ? (
            <p>No notes yet...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notes.map((note) => (
                <div
                  key={note._id}
                  className="p-4 bg-white shadow rounded-lg border"
                >
                  <h3 className="font-semibold text-lg mb-2">
                    {note.topic}
                  </h3>

                  {/* NOTE PREVIEW */}
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">
                    {note.content.slice(0, 150)}
                    {note.content.length > 150 ? "..." : ""}
                  </p>

                  {/* NOTE ACTIONS */}
                  <div className="flex gap-2 mt-3">

                    {/* VIEW DETAILS */}
                    <button
                      onClick={() => setSelectedNote(note)}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                    >
                      View Details
                    </button>

                    {/* DELETE NOTE */}
                    <button
                      onClick={() => handleDeleteNote(note._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* NOTE DETAILS MODAL */}
        {selectedNote && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] overflow-y-auto p-6">

              <h2 className="text-2xl font-bold mb-4">
                {selectedNote.topic}
              </h2>

              <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                {selectedNote.content}
              </div>

              {/* MODAL ACTIONS */}
              <div className="flex gap-2 mt-6">

                {/* CLOSE */}
                <button
                  onClick={() => setSelectedNote(null)}
                  className="bg-gray-700 text-white px-5 py-2 rounded hover:bg-gray-800"
                >
                  Close
                </button>

                {/* DELETE FROM MODAL */}
                <button
                  onClick={() => handleDeleteNote(selectedNote._id)}
                  className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600"
                >
                  Delete Note
                </button>

              </div>

            </div>
          </div>
        )}

        {/* DASHBOARD CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          {/* NOTES */}
          <div className="p-5 bg-white shadow rounded-lg">

            <h3 className="text-lg font-bold">
              📄 Notes
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Generate and manage your study notes.
            </p> 

          </div>

          {/* QUIZZES */}
          <button
            onClick={() => navigate("/quiz")}
            className="p-5 bg-white shadow rounded-lg text-left hover:shadow-lg hover:bg-blue-50 transition"
          >
            <h3 className="text-lg font-bold">
              📝 Quizzes
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Generate AI quizzes and test your knowledge.
            </p>
          </button>

          {/* PROGRESS */}
          <div className="p-5 bg-white shadow rounded-lg">
            <h3 className="text-lg font-bold">
              📊 Progress
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Track your learning and quiz performance.
            </p>
            <p className="text-xs text-blue-600 mt-2">
              Coming soon
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
