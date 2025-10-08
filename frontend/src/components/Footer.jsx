import React from "react";

function Footer() {
  return (
    <footer className="mt-auto px-6 py-6 text-center text-slate-300 border-t border-violet-900/30 bg-white/5 backdrop-blur supports-[backdrop-filter]:bg-white/10">
      <p>© {new Date().getFullYear()} LiveWell AI — Your Holistic Health Companion 🌿</p>
    </footer>
  );
}

export default Footer;


