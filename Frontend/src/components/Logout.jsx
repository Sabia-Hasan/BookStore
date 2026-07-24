import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import toast from "react-hot-toast";

function Logout({ dropdown = false }) {
  const [, setAuthUser] = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      setAuthUser(null);

      localStorage.removeItem("Users");
      localStorage.removeItem("token");

      toast.success("Logged out successfully");

      navigate("/");
    } catch (error) {
      toast.error("Error: " + error);
    }
  };

  if (dropdown) {
    return (
      <button
        onClick={handleLogout}
        className="w-full text-left"
      >
        🚪 Logout
      </button>
    );
  }

  return (
    <button
      className="px-3 py-2 bg-red-500 text-white rounded-md"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
}

export default Logout;