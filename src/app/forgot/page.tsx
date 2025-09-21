"use client";

import { useState } from "react";
import { useAuth } from "@/app/context/AuthContext";

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState<string>("");
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const t: string | null = forgotPassword(email);
    if (!t) {
      setError("Email not found");
      return;
    }
    setToken(t);
    setError("");
  };

  return (
    <div className="container mx-auto p-8 max-w-sm">
      <h1 className="text-2xl font-bold mb-4">Forgot Password</h1>
      {token ? (
        <div>
          <p>
            Your reset token: <strong>{token}</strong>
          </p>
          <p>
            Use this token on{" "}
            <a href="/reset" className="text-blue-500">
              Reset Password
            </a>{" "}
            page
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border px-3 py-2 rounded"
          />
          {error && <p className="text-red-500">{error}</p>}
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Send Reset Token
          </button>
        </form>
      )}
    </div>
  );
}
