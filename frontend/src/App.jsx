import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WelcomePage from "./pages/WelcomePage";
import ChatbotPage from "./pages/ChatbotPage";
import MentalHealth from "./pages/MentalHealth";
import PhysicalHealth from "./pages/PhysicalHealth";
import AITherapy from "./pages/AITherapy";
import AIMeditation from "./pages/AIMeditation";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProtectedRoute from "./components/ProtectedRoute";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import FeaturesHub from "./pages/FeaturesHub";

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-neutral-950 to-violet-950 text-slate-100">
        <Navbar />

        {/* 📄 PAGE CONTENT */}
        <main className="flex-grow py-10 px-4 md:px-8">
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/features" element={<ProtectedRoute><FeaturesHub /></ProtectedRoute>} />
            <Route path="/chatbot" element={<ProtectedRoute><ChatbotPage /></ProtectedRoute>} />
            <Route path="/mental" element={<ProtectedRoute><MentalHealth /></ProtectedRoute>} />
            <Route path="/physical" element={<ProtectedRoute><PhysicalHealth /></ProtectedRoute>} />
            <Route path="/therapy" element={<ProtectedRoute><AITherapy /></ProtectedRoute>} />
            <Route path="/meditation" element={<ProtectedRoute><AIMeditation /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
