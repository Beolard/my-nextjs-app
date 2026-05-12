
"use client";

import ProtectedRoute from "../../components/ProtectedRoute";
import { useAuth } from "../../context/AuthContext";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <ProtectedRoute>
      <div className="max-w-md mx-auto mt-20">
        <h1 className="text-2xl font-bold mb-3">Hello, {user?.username}</h1>
        <p>Email: {user?.email}</p>
        <button
          onClick={logout}
          className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </ProtectedRoute>
  );
}
