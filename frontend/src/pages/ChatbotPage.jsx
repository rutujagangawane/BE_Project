import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ChatbotPage() {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi there! I'm your LiveWell Assistant. How are you feeling today?" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");

    // Simulated AI response (replace with OpenAI API)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Got it! Let’s explore your health insights together." },
      ]);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center p-6 md:p-8">
      <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-400">AI Health Assistant 🤖</h2>

      <div className="w-full max-w-3xl rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur shadow-xl flex flex-col min-h-[60vh]">
        <div className="flex-1 overflow-y-auto space-y-3 mb-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-2xl max-w-[75%] ${
                msg.sender === "user"
                  ? "ml-auto bg-gradient-to-r from-sky-500 to-indigo-500 text-white"
                  : "mr-auto bg-white/10 text-slate-100 border border-white/10"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <input
            className="flex-1 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-white placeholder-slate-300 focus:outline-none focus:border-sky-400"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            className="px-6 py-2 rounded-full font-semibold text-white bg-gradient-to-r from-sky-500 to-indigo-500 hover:opacity-90"
          >
            Send
          </motion.button>
        </div>
      </div>
    </div>
  );
}
