import React from "react";

const AboutUs = () => {
  return (
    <div className="flex flex-col items-center p-6 md:p-8 bg-gradient-to-b from-black via-zinc-900 to-purple-950 min-h-screen text-slate-100">
      {/* Header */}
      <div className="w-full max-w-4xl text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
          About Us
        </h1>
        <p className="text-slate-300 text-lg">
          LiveWell AI is your holistic health companion — combining AI-powered insights, therapy, and mindfulness coaching to help you live healthier and happier.
        </p>
      </div>

      {/* Mission Section */}
      <div className="w-full max-w-4xl rounded-2xl p-8 mb-8 bg-black/30 border border-purple-700 backdrop-blur shadow-xl">
        <h2 className="text-2xl md:text-3xl font-semibold text-violet-400 mb-3">Our Mission</h2>
        <p className="text-slate-200 text-lg">
          To provide personalized, accessible, and AI-driven wellness solutions that improve mental and physical health for everyone.
        </p>
      </div>

      {/* Vision Section */}
      <div className="w-full max-w-4xl rounded-2xl p-8 mb-8 bg-black/30 border border-purple-700 backdrop-blur shadow-xl">
        <h2 className="text-2xl md:text-3xl font-semibold text-violet-400 mb-3">Our Vision</h2>
        <p className="text-slate-200 text-lg">
          To empower individuals to achieve optimal health and mindfulness through innovative AI-powered tools and holistic wellness guidance.
        </p>
      </div>

      {/* Features Section */}
      <div className="w-full max-w-4xl rounded-2xl p-8 mb-8 bg-black/30 border border-purple-700 backdrop-blur shadow-xl">
        <h2 className="text-2xl md:text-3xl font-semibold text-violet-400 mb-3">Key Features</h2>
        <ul className="list-disc ml-6 text-slate-200 text-lg space-y-2">
          <li>💬 AI-Powered Chatbot for personalized health advice</li>
          <li>🧘 Guided Meditation & Mindfulness Coach</li>
          <li>🩺 Physical Health Symptom Analysis</li>
          <li>🧠 Mental Health Therapy Exercises & Recommendations</li>
          <li>📊 Dashboard to track wellness progress</li>
        </ul>
      </div>

      {/* Team Section */}
      <div className="w-full max-w-4xl rounded-2xl p-8 mb-8 bg-black/30 border border-purple-700 backdrop-blur shadow-xl">
        <h2 className="text-2xl md:text-3xl font-semibold text-violet-400 mb-3">Our Team</h2>
        <p className="text-slate-200 text-lg">
          We are a team of engineers and health enthusiasts dedicated to creating AI-powered solutions that improve holistic health and well-being.
          Contact us at <a href="mailto:contact@livewell.ai" className="text-fuchsia-400 underline">contact@livewell.ai</a>.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
