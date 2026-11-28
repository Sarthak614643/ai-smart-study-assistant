import { useState } from "react";

export default function AI() {
  const [topic, setTopic] = useState("");
  const [response, setResponse] = useState("");

  const handleAsk = async () => {
    const res = await fetch("http://localhost:5000/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ topic })
    });

    const data = await res.text();
    setResponse(data);
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">AI Assistant</h1>

      <input
        type="text"
        placeholder="Enter topic"
        className="border p-2 mr-2"
        onChange={(e) => setTopic(e.target.value)}
      />

      <button
        onClick={handleAsk}
        className="bg-blue-500 text-white px-4 py-2"
      >
        Ask AI
      </button>

      <p className="mt-4">{response}</p>
    </div>
  );
}