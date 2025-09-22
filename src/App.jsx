import React, { useState, useEffect } from "react";
import FinanceDashboard from "./FinanceDashboard.jsx";

function WelcomeScreen() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center font-mono">
      <div className="text-center">
        <div className="bg-gradient-to-r from-purple-600 to-violet-600 p-8 rounded-3xl mb-8 mx-auto w-32 h-32 flex items-center justify-center">
          <div className="text-6xl">💎</div>
        </div>
        <h1 className="text-6xl font-black text-white mb-4 tracking-tight">QUANTUM VAULT</h1>
        <p className="text-purple-400 text-lg uppercase tracking-widest">INITIALIZING SYSTEM...</p>
        <div className="mt-8 flex justify-center">
          <div className="w-16 h-1 bg-purple-600 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return showWelcome ? <WelcomeScreen /> : <FinanceDashboard />;
}