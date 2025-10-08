import React from "react";
import { motion } from "framer-motion";

export default function WelcomePage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center text-slate-100">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        {/* <img src="/logo.png" alt="LiveWell Logo" className="w-36 mx-auto mb-4" /> */}
        <h1 className="text-5xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Welcome to LiveWell 🌿</h1>
        <p className="text-lg mb-8 max-w-xl mx-auto text-slate-300">
          Your AI-powered holistic health companion — empowering your mental, physical, 
          and emotional wellbeing through intelligent insights.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="px-8 py-3 rounded-full shadow-lg font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90"
          onClick={() => {
            const token = localStorage.getItem("token");
            if (token) {
              window.location.href = "/features";
            } else {
              window.location.href = "/login";
            }
          }}
        >
          Get Started
        </motion.button>
      </motion.div>
    </div>
  );
}
