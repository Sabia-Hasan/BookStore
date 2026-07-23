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
    onClick={handleLogout}
    className="w-full text-left"
  >
    🚪 Logout
  </button>
);}

export default Logout;