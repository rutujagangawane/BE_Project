import React, { useState } from "react";

const AITherapy = () => {
  const [selectedMood, setSelectedMood] = useState("");
  const [therapy, setTherapy] = useState(null);

  const handleRecommend = () => {
    const therapyPlans = {
      stress: "Try deep breathing: inhale 4s, hold 4s, exhale 4s. Repeat 5 times.",
      anxiety: "Listen to calming music or meditate for 10 minutes.",
      sadness: "Write down 3 things you're grateful for today.",
    };
    setTherapy(therapyPlans[selectedMood] || "Select a mood to get AI suggestions.");
  };

  return (
    <div className="flex flex-col items-center p-6 md:p-8">
      <div className="w-full max-w-3xl rounded-2xl p-8 md:p-10 text-center bg-white/5 border border-white/10 backdrop-blur shadow-2xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">🧘 AI Therapy</h1>
        <p className="text-slate-300 mb-6">
          Choose your current mood, and the AI will guide you with personalized mental therapy exercises.
        </p>

        <div className="flex justify-center gap-3 md:gap-6 mb-8">
          {["stress", "anxiety", "sadness"].map((mood) => (
            <button
              key={mood}
              onClick={() => setSelectedMood(mood)}
              className={`px-5 md:px-6 py-3 rounded-xl font-semibold transition-all ${
                selectedMood === mood
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white"
                  : "bg-white/10 text-slate-100 border border-violet-900/30 hover:bg-white/20"
              }`}
            >
              {mood.charAt(0).toUpperCase() + mood.slice(1)}
            </button>
          ))}
        </div>

        <button
          onClick={handleRecommend}
          className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-xl hover:opacity-90"
        >
          Get Therapy Recommendation
        </button>

        {therapy && (
          <div className="mt-10 bg-white/5 border border-violet-900/30 p-6 rounded-xl shadow-md text-left">
            <h2 className="text-2xl font-semibold text-violet-300 mb-2">Your AI Recommendation:</h2>
            <p className="text-slate-200 text-lg">{therapy}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AITherapy;
