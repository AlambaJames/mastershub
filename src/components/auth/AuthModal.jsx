import React, { useEffect, useState } from "react";
import { X, Shield } from "lucide-react";
import { useApp } from "../../context/AppContext";

export default function AuthModal({ isOpen, initialMode = "student", onClose, onAdminSuccess }) {
  const { registerStudent, loginStudent, loginAdmin } = useApp();
  const [mode, setMode] = useState(initialMode);
  const [authTab, setAuthTab] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setAuthTab("signin");
      setName("");
      setEmail("");
      setPassword("");
      setError("");
      setSubmitting(false);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (mode === "admin") {
        await loginAdmin({ email, password });
        setEmail("");
        setPassword("");
        onClose();
        if (onAdminSuccess) onAdminSuccess();
      } else if (authTab === "signup") {
        if (!name.trim()) throw new Error("Please enter your full name.");
        await registerStudent({ name, email, password });
        setName("");
        setEmail("");
        setPassword("");
        onClose();
      } else {
        await loginStudent({ email, password });
        setEmail("");
        setPassword("");
        onClose();
      }
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg border border-ash-200 bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between border-b border-ash-200 pb-3">
          <div className="flex items-center gap-2">
            {mode === "admin" && <Shield className="h-5 w-5 text-ash-900" />}
            <h2 className="text-xl font-bold text-ash-900">
              {mode === "admin"
                ? "Administrator Sign In"
                : authTab === "signup"
                ? "Create Student Account"
                : "Student Sign In"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-ash-700 hover:bg-ash-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 flex gap-2 border-b border-ash-200 pb-3 text-sm">
          <button
            type="button"
            onClick={() => {
              setMode("student");
              setEmail("");
              setPassword("");
              setError("");
            }}
            className={`rounded px-3 py-1.5 ${
              mode === "student"
                ? "bg-ash-900 text-white"
                : "bg-ash-100 text-ash-800 hover:bg-ash-200"
            }`}
          >
            Student Portal
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("admin");
              setEmail("");
              setPassword("");
              setError("");
            }}
            className={`rounded px-3 py-1.5 ${
              mode === "admin"
                ? "bg-ash-900 text-white"
                : "bg-ash-100 text-ash-800 hover:bg-ash-200"
            }`}
          >
            Admin Sign In
          </button>
        </div>

        {mode === "student" && (
          <div className="mb-4 grid grid-cols-2 rounded border border-ash-200 bg-ash-50 p-1 text-sm">
            <button
              type="button"
              onClick={() => {
                setAuthTab("signin");
                setError("");
              }}
              className={`rounded py-1.5 font-medium ${
                authTab === "signin" ? "bg-white text-ash-900 shadow-sm" : "text-ash-700"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab("signup");
                setError("");
              }}
              className={`rounded py-1.5 font-medium ${
                authTab === "signup" ? "bg-white text-ash-900 shadow-sm" : "text-ash-700"
              }`}
            >
              Sign Up
            </button>
          </div>
        )}

        {mode === "student" && authTab === "signup" && (
          <p className="mb-4 rounded border border-ash-200 bg-ash-50 p-3 text-xs leading-relaxed text-ash-800">
            Every registered student account receives immediate access to all{" "}
            <strong>Beginner</strong> modules. <strong>Intermediate</strong> tracks remain locked
            until ₦5,000 GTBank verification.
          </p>
        )}

        {error && (
          <div className="mb-4 rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">
          {mode === "student" && authTab === "signup" && (
            <div>
              <label className="mb-1 block text-sm font-medium text-ash-900">Full Name</label>
              <input
                type="text"
                required
                autoComplete="off"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded border border-ash-300 px-3 py-2 text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium text-ash-900">Email Address</label>
            <input
              type="email"
              required
              autoComplete="off"
              name={mode === "admin" ? "mh_admin_identifier" : "mh_student_email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border border-ash-300 px-3 py-2 text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-ash-900">Password</label>
            <input
              type="password"
              required
              autoComplete="new-password"
              name={mode === "admin" ? "mh_admin_secret" : "mh_student_secret"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded border border-ash-300 px-3 py-2 text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded bg-ash-900 py-2.5 text-sm font-medium text-white transition hover:bg-ash-800 disabled:opacity-60"
          >
            {submitting
              ? "Please wait..."
              : mode === "admin"
              ? "Sign In to Admin Console"
              : authTab === "signup"
              ? "Create Account"
              : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}