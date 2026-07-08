import React from "react";
import { useAuth } from "../context/AuthProvider";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function Logout() {
  const [, setAuthUser] = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    try {
      setAuthUser(null);

      localStorage.removeItem("Users");
      localStorage.removeItem("token");

      toast.success("Logged out successfully");

      setTimeout(() => {
        navigate("/");
      }, 800);
    } catch (error) {
      toast.error("Error: " + error.message);
    }
  };

  return (
    <button
      className="px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
}

export default Logout;