import React, { useState } from "react";
import { motion } from "framer-motion";

export default function MentalHealth() {
  const [stress, setStress] = useState(40);
  const [anxiety, setAnxiety] = useState(30);
  const [depression, setDepression] = useState(20);

  return (
    <div className="flex flex-col items-center p-6">
      <h2 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">Mental Health Analysis 🧠</h2>

      <div className="rounded-2xl p-6 w-full max-w-2xl shadow-md bg-white/5 border border-white/10">
        <p className="text-lg text-slate-200 mb-4">
          Select or input your current emotional state. The AI will analyze your stress, anxiety, and depression levels.
        </p>

        <div className="space-y-4">
          {[
            { label: "Stress", value: stress, set: setStress },
            { label: "Anxiety", value: anxiety, set: setAnxiety },
            { label: "Depression", value: depression, set: setDepression },
          ].map((item, i) => (
            <div key={i}>
              <p className="font-semibold text-violet-300">{item.label}: {item.value}%</p>
              <input
                type="range"
                min="0"
                max="100"
                value={item.value}
                onChange={(e) => item.set(e.target.value)}
                className="w-full accent-violet-400"
              />
            </div>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-6 py-2 rounded-full mt-6 font-semibold"
        >
          Analyze Now
        </motion.button>
      </div>
    </div>
  );
}
