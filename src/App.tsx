import React from "react";
import { motion } from "framer-motion";
import { ParticipanteForm } from "./components/ParticipanteForm";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
            Gift Wise
          </h1>
          <p className="text-gray-300 text-xl">
            Organize seu amigo secreto de forma inteligente
          </p>
        </motion.div>
        <ParticipanteForm />
      </div>
    </div>
  );
}

export default App;
