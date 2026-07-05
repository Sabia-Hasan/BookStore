import React from "react";
import { useAuth } from "../context/AuthProvider";
import toast from "react-hot-toast";

function Logout() {

  const [, setAuthUser] = useAuth();

  const handleLogout = () => {

    try {

      setAuthUser(null);

      localStorage.removeItem("Users");
      localStorage.removeItem("token");

      toast.success("Logout successfully");

      setTimeout(() => {
        window.location.reload();
      }, 1000);

    } catch (error) {

      toast.error("Error: " + error);
    }
  };

  return (
    <div>
      <button
        className="px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default Logout;