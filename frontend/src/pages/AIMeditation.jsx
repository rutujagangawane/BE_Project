import React, { useState, useEffect } from "react";

const AIMeditation = () => {
  const [sessionTime, setSessionTime] = useState(5);
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(sessionTime * 60);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let timer;
    if (started && timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      if (timeLeft % 30 === 0) setMessage("Breathe in... Breathe out...");
    } else if (timeLeft === 0) {
      setMessage("✨ Session complete! Great job staying mindful.");
      setStarted(false);
    }
    return () => clearTimeout(timer);
  }, [started, timeLeft]);

  const startSession = () => {
    setStarted(true);
    setMessage("Relax your body and focus on your breath...");
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex flex-col items-center justify-center p-6 md:p-8">
      <div className="rounded-2xl w-full max-w-3xl p-8 md:p-10 text-center bg-white/5 border border-white/10 backdrop-blur shadow-2xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">🧘 AI Meditation & Mindfulness Coach</h1>
        <p className="text-slate-300 mb-6">
          Set your session duration and let the AI guide you through a calm, focused breathing routine.
        </p>

        <div className="flex justify-center items-center gap-4 mb-6">
          <label className="text-lg font-semibold text-violet-300">Session (minutes):</label>
          <input
            type="number"
            min="1"
            max="30"
            className="w-20 text-center bg-white/10 border border-violet-900/30 rounded-xl p-2 text-white focus:outline-none focus:border-violet-400"
            value={sessionTime}
            onChange={(e) => {
              setSessionTime(e.target.value);
              setTimeLeft(e.target.value * 60);
            }}
          />
        </div>

        <button
          onClick={startSession}
          disabled={started}
          className={`px-6 py-3 rounded-xl font-semibold transition-all ${
            started
              ? "bg-white/10 text-slate-300 cursor-not-allowed"
              : "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:opacity-90"
          }`}
        >
          Start Session
        </button>

        <div className="mt-8 text-5xl font-bold text-violet-300">
          {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </div>

        {message && (
          <p className="mt-6 text-lg text-slate-200 italic">{message}</p>
        )}
      </div>
    </div>
  );
};

export default AIMeditation;
