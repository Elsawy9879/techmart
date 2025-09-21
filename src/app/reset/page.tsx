"use client";

import { useState } from "react";
import { useAuth } from "@/app/context/AuthContext";

export default function ResetPasswordPage() {
  const { resetPassword } = useAuth();
  const [token, setToken] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleReset = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const success = resetPassword(token, newPassword);
    setMessage(success ? "Password reset successfully!" : "Invalid token");
  };

  return (
    <div className="container mx-auto p-8 max-w-sm">
      <h1 className="text-2xl font-bold mb-4">Reset Password</h1>

      <form onSubmit={handleReset} className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Reset token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          className="border px-3 py-2 rounded"
          required
        />

        <input
          type="password"
          placeholder="New password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="border px-3 py-2 rounded"
          required
        />

        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Reset Password
        </button>
      </form>

      {message && <p className="mt-2">{message}</p>}
    </div>
  );
}
