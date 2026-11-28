
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Please enter email and password.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const data = await res.text();

      if (!res.ok || !data.toLowerCase().includes("successful")) {
        setMessage(data || "Invalid email or password.");
        return;
      }

      // Save user information in JSON format
      localStorage.setItem(
        "user",
        JSON.stringify({
          email: email.trim(),
        })
      );

      // Go to Dashboard after successful login
      navigate("/dashboard");

    } catch (error) {
      console.error("Login error:", error);
      setMessage("Cannot connect to server. Please check your backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-80">

        <h2 className="text-2xl font-bold mb-2 text-center">
          Login
        </h2>

        <p className="text-gray-500 text-center mb-4">
          Welcome back to Smart Study Assistant
        </p>

        <form onSubmit={handleLogin}>
          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full mb-3 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full mb-4 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Login button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white w-full py-2 rounded"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Error message */}
        {message && (
          <p className="text-red-500 text-sm text-center mt-3">
            {message}
          </p>
        )}

        {/* Signup link */}
        <p className="text-center text-sm mt-5">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-500 font-semibold hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}
