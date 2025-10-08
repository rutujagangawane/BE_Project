import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

function SignupPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!username || !email || !password || !confirmPassword) {
      setMessage("Please fill in all fields");
      return;
    }
    if (username.trim().length < 3) {
      setMessage("Username must be at least 3 characters");
      return;
    }
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }
    try {
      setLoading(true);
      await axios.post(`${API_BASE}/api/signup`, { username, email, password });
      navigate("/features");
    } catch (err) {
      const detail = err?.response?.data?.detail;
      if (Array.isArray(detail) && detail[0]?.msg) {
        setMessage(detail[0].msg);
      } else if (typeof detail === "string") {
        setMessage(detail);
      } else {
        setMessage("Signup failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto rounded-2xl p-6 bg-white/5 border border-violet-900/30 backdrop-blur shadow-lg">
      <h1 className="text-2xl font-semibold mb-4 text-violet-300">Create account</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Username</label>
          <input className="w-full bg-white/10 border border-violet-900/30 rounded px-3 py-2 text-white placeholder-slate-300" placeholder="Your username" value={username} onChange={(e)=>setUsername(e.target.value)} required />
        </div>
        <div>
          <label className="block mb-1">Email</label>
          <input className="w-full bg-white/10 border border-violet-900/30 rounded px-3 py-2 text-white placeholder-slate-300" placeholder="you@example.com" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block mb-1">Password</label>
          <input className="w-full bg-white/10 border border-violet-900/30 rounded px-3 py-2 text-white placeholder-slate-300" placeholder="••••••••" type="password" maxLength={72} value={password} onChange={(e)=>setPassword(e.target.value)} required />
        </div>
        <div>
          <label className="block mb-1">Confirm Password</label>
          <input className="w-full bg-white/10 border border-violet-900/30 rounded px-3 py-2 text-white placeholder-slate-300" placeholder="••••••••" type="password" maxLength={72} value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} required />
        </div>
        {message && <p className="text-sm text-red-400">{message}</p>}
        <button disabled={loading} className="w-full py-2 rounded bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:opacity-90 disabled:opacity-60">
          {loading ? "Signing up..." : "Create account"}
        </button>
      </form>
    </div>
  );
}

export default SignupPage;


