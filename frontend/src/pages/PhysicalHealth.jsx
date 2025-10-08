import React, { useState } from "react";

const PhysicalHealth = () => {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState(null);

  const handleAnalyze = () => {
    // Placeholder for AI diagnosis logic
    setResult({
      disease: "Possible Common Cold",
      prevention: "Stay hydrated, rest well, and take vitamin C.",
      otherSymptoms: "Sneezing, sore throat, mild fever",
    });
  };

  return (
    <div className="flex flex-col items-center p-6 md:p-8">
      <div className="w-full max-w-3xl rounded-2xl p-8 md:p-10 text-center bg-white/5 border border-white/10 backdrop-blur shadow-2xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
          🩺 Physical Health Diagnosis
        </h1>
        <p className="text-slate-300 mb-6">
          Describe your physical symptoms and get AI-powered insights about possible conditions.
        </p>

        <textarea
          placeholder="Enter your symptoms (e.g., headache, fever, sore throat)..."
          className="w-full p-4 bg-white/10 border border-violet-900/30 rounded-xl focus:outline-none focus:border-violet-400 text-white placeholder-slate-300"
          rows={5}
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
        />

        <button
          onClick={handleAnalyze}
          className="mt-6 px-6 py-3 bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-semibold rounded-xl hover:opacity-90 transition-all duration-200"
        >
          Analyze Symptoms
        </button>

        {result && (
          <div className="mt-10 text-left bg-white/5 border border-white/10 p-6 rounded-xl shadow-md text-slate-200">
            <h2 className="text-2xl font-semibold text-sky-300 mb-2">
              AI Diagnosis Result:
            </h2>
            <p><strong>Possible Disease:</strong> {result.disease}</p>
            <p><strong>Prevention:</strong> {result.prevention}</p>
            <p><strong>Related Symptoms:</strong> {result.otherSymptoms}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhysicalHealth;
