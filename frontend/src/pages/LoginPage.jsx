import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!email || !password) {
      setMessage("Please fill in all fields");
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post(`${API_BASE}/api/login`, { email, password });
      localStorage.setItem("token", res.data.access_token);
      navigate("/features");
    } catch (err) {
      setMessage(err?.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto rounded-2xl p-6 bg-white/5 border border-violet-900/30 backdrop-blur shadow-lg">
      <h1 className="text-2xl font-semibold mb-4 text-violet-300">Login</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Email</label>
          <input className="w-full bg-white/10 border border-violet-900/30 rounded px-3 py-2 text-white placeholder-slate-300" placeholder="you@example.com" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block mb-1">Password</label>
          <input className="w-full bg-white/10 border border-violet-900/30 rounded px-3 py-2 text-white placeholder-slate-300" placeholder="••••••••" type="password" maxLength={72} value={password} onChange={(e)=>setPassword(e.target.value)} required />
        </div>
        {message && <p className="text-sm text-red-400">{message}</p>}
        <button disabled={loading} className="w-full py-2 rounded bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:opacity-90 disabled:opacity-60">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="text-sm mt-3 text-slate-300">Don't have an account? <a href="/signup" className="text-violet-300 underline">Create one</a></p>
    </div>
  );
}

export default LoginPage;


