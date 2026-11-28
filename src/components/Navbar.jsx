
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="bg-gray-800 text-white p-4 flex gap-4 items-center">
      <Link to="/dashboard">Dashboard</Link>

      <Link to="/upload">Upload</Link>

      <button onClick={handleLogout}>
        Logout
      </button>
    </nav>
  );
}
