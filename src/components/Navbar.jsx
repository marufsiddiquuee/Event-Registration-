import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between bg-indigo-600 px-4 py-3 text-white">
      <Link to="/" className="text-lg font-bold">EventHub</Link>
      {user && (
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden sm:inline">{user.email}</span>
          <button onClick={handleLogout} className="rounded bg-white px-3 py-1 font-medium text-indigo-600">
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
