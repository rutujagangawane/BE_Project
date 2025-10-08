import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn = Boolean(localStorage.getItem("token"));
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <nav className="backdrop-blur supports-[backdrop-filter]:bg-white/10 bg-white/5 text-white px-4 py-2 shadow-lg sticky top-0 z-40 border-b border-violet-900/30">
      <div className="w-full max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="LiveWell Logo" className="w-19 h-19 object-contain" />
          <span className="text-xl font-semibold tracking-wide text-white">LiveWell AI</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/" className="hover:text-violet-300 transition">Home</Link>
          <Link to="/about" className="hover:text-violet-300 transition">About Us</Link>
          <Link to="/contact" className="hover:text-violet-300 transition">Contact</Link>
        </div>
        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <button onClick={handleLogout} className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:opacity-90 transition">Logout</button>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:opacity-90 transition">Login</Link>
              <Link to="/signup" className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 border border-violet-900/30 transition">Signup</Link>
            </>
          )}
        </div>
        <button className="md:hidden text-xl" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </div>
      {menuOpen && (
        <div className="bg-white/5 backdrop-blur text-white flex flex-col md:hidden py-3 space-y-2 shadow-lg border-t border-violet-900/30">
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          {isLoggedIn ? (
            <button onClick={() => { setMenuOpen(false); handleLogout(); }} className="mt-2 text-left">Logout</button>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="mt-2">Login</Link>
              <Link to="/signup" onClick={() => setMenuOpen(false)}>Signup</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;


