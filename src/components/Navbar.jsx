import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-gray-100 shadow px-6 py-4 flex justify-between items-center">
      <h2
        className="text-xl font-bold text-blue-600 cursor-pointer"
        onClick={() => navigate("/")}
      >
        My App
      </h2>

      {user ? (
        <div className="flex items-center gap-4">
          <span className="text-gray-700">Hello, {user.user.name}</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors font-semibold"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors font-semibold"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition-colors font-semibold"
          >
            Register
          </button>
        </div>
      )}
    </nav>
  );
}
