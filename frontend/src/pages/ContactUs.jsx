import React, { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-purple-950 flex flex-col items-center p-6 md:p-12 text-slate-100">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-3xl text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
          📬 Contact Us
        </h1>
        <p className="text-lg text-slate-300">
          Have questions, feedback, or need support? Fill out the form below and we’ll get back to you promptly.
        </p>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        onSubmit={handleSubmit}
        className="w-full max-w-3xl flex flex-col gap-6"
      >
        {submitted && (
          <div className="p-4 bg-fuchsia-600/30 text-fuchsia-400 rounded-xl text-center font-semibold shadow-md">
            ✅ Your message has been sent successfully!
          </div>
        )}

        {/* Name */}
        <div className="relative">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Your Name"
            className="peer w-full p-4 rounded-xl bg-black/40 border-b-2 border-violet-600 focus:outline-none focus:border-fuchsia-500 text-white placeholder-transparent"
          />
          <label className="absolute left-4 -top-3 text-fuchsia-400 text-sm bg-black/90 px-1 peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base transition-all">
            Name
          </label>
        </div>

        {/* Email */}
        <div className="relative">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="Your Email"
            className="peer w-full p-4 rounded-xl bg-black/40 border-b-2 border-violet-600 focus:outline-none focus:border-fuchsia-500 text-white placeholder-transparent"
          />
          <label className="absolute left-4 -top-3 text-fuchsia-400 text-sm bg-black/90 px-1 peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base transition-all">
            Email
          </label>
        </div>

        {/* Subject */}
        <div className="relative">
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="peer w-full p-4 rounded-xl bg-black/40 border-b-2 border-violet-600 focus:outline-none focus:border-fuchsia-500 text-white placeholder-transparent"
          />
          <label className="absolute left-4 -top-3 text-fuchsia-400 text-sm bg-black/90 px-1 peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base transition-all">
            Subject
          </label>
        </div>

        {/* Message */}
        <div className="relative">
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={5}
            className="peer w-full p-4 rounded-xl bg-black/40 border-b-2 border-violet-600 focus:outline-none focus:border-fuchsia-500 text-white placeholder-transparent"
          ></textarea>
          <label className="absolute left-4 -top-3 text-fuchsia-400 text-sm bg-black/90 px-1 peer-placeholder-shown:top-4 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base transition-all">
            Message
          </label>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-4 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold rounded-full shadow-lg transition-all"
          type="submit"
        >
          Send Message
        </motion.button>
      </motion.form>

      {/* Optional Contact Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="w-full max-w-3xl mt-12 text-center text-slate-400 space-y-1"
      >
        <p>📧 Email: contact@livewell.ai</p>
        <p>📍 Address: 123 Wellness Street, Healthy City</p>
        <p>📞 Phone: +91 98765 43210</p>
      </motion.div>
    </div>
  );
};

export default Contact;
