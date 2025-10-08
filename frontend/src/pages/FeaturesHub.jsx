import React from "react";
import { Link } from "react-router-dom";

const cards = [
  { title: "AI Chatbot", to: "/chatbot", desc: "Chat with your AI companion." },
  { title: "Mental Health", to: "/mental", desc: "Resources for mental wellbeing." },
  { title: "Physical Health", to: "/physical", desc: "Track and tips for physical health." },
  { title: "AI Therapy", to: "/therapy", desc: "Guided AI therapy sessions." },
  { title: "AI Meditation", to: "/meditation", desc: "Mindful meditation sessions." },
  { title: "Dashboard", to: "/dashboard", desc: "Overview of your activity." },
];

function FeaturesHub() {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((c) => (
        <Link key={c.to} to={c.to} className="rounded-2xl p-6 bg-white/5 border border-violet-900/30 backdrop-blur hover:bg-white/10 transition shadow-lg">
          <h3 className="text-xl font-semibold text-violet-300 mb-2">{c.title}</h3>
          <p className="text-slate-300">{c.desc}</p>
        </Link>
      ))}
    </div>
  );
}

export default FeaturesHub;


