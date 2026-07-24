import React from "react";
import { useAuth } from "../context/AuthProvider";

function Profile() {
  const [authUser] = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 pt-24 px-4">
      <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="bg-pink-500 text-white p-8 flex items-center gap-6">

          <div className="w-24 h-24 rounded-full bg-white text-pink-500 flex items-center justify-center text-4xl font-bold">

            {authUser?.fullname
              ?.split(" ")
              .map((word) => word[0])
              .join("")
              .substring(0, 2)
              .toUpperCase()}

          </div>

          <div>

            <h1 className="text-3xl font-bold">
              {authUser?.fullname}
            </h1>

            <p className="opacity-90">
              {authUser?.email}
            </p>

          </div>

        </div>

        {/* Details */}

        <div className="p-8 space-y-6">

          <div className="grid md:grid-cols-2 gap-6">

            <div className="border rounded-lg p-5">
              <h3 className="text-gray-500 text-sm">
                Full Name
              </h3>

              <p className="text-xl font-semibold">
                {authUser?.fullname}
              </p>
            </div>

            <div className="border rounded-lg p-5">
              <h3 className="text-gray-500 text-sm">
                Email
              </h3>

              <p className="text-xl font-semibold">
                {authUser?.email}
              </p>
            </div>

            <div className="border rounded-lg p-5">
              <h3 className="text-gray-500 text-sm">
                Role
              </h3>

              <p className="text-xl font-semibold capitalize">
                {authUser?.role}
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;