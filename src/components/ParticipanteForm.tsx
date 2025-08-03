import React, { useState } from "react";
import { Participante } from "../types/tipos";
import { sortearParticipantes } from "../utils/sorteio";
import { sendGiftEmail } from "../services/email";
import { motion, AnimatePresence } from "framer-motion";

export function ParticipanteForm() {
  const [participantes, setParticipantes] = useState<Participante[]>([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [presente, setPresente] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const novoParticipante: Participante = {
      nome,
      email,
      presente,
    };

    setParticipantes([...participantes, novoParticipante]);
    setNome("");
    setEmail("");
    setPresente("");
  };

  const sortearEEnviar = async () => {
    if (participantes.length < 2) {
      alert("É necessário pelo menos 2 participantes para realizar o sorteio");
      return;
    }

    try {
      setIsProcessing(true);
      // Realizar o sorteio uma única vez
      const sorteio = sortearParticipantes(participantes);

      // Enviar um email para cada par do sorteio
      for (const par of sorteio) {
        await sendGiftEmail({
          to_name: par.de.nome,
          to_email: par.de.email,
          assigned_name: par.para.nome,
          assigned_gift: par.para.presente,
        });
        // Adicionando um pequeno delay entre os envios para evitar sobrecarga
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);

      // Limpar a lista de participantes após o sorteio bem-sucedido
      setParticipantes([]);
    } catch (error) {
      console.error("Erro no processo:", error);
      alert("Ocorreu um erro durante o sorteio. Por favor, tente novamente.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <motion.div className="max-w-4xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="backdrop-blur-lg bg-white/10 rounded-2xl shadow-2xl p-8 mb-8"
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-gray-300 text-sm font-medium">
              Nome
            </label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-gray-300 text-sm font-medium">
              E-mail
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <div className="md:col-span-2 space-y-2">
            <label className="block text-gray-300 text-sm font-medium">
              Presente Desejado
            </label>
            <input
              type="text"
              value={presente}
              onChange={(e) => setPresente(e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-gray-600 rounded-lg text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              required
            />
          </div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mt-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-purple-500/25"
        >
          Adicionar Participante
        </motion.button>
      </form>

      {participantes.length >= 2 && (
        <motion.button
          onClick={sortearEEnviar}
          disabled={isProcessing}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full mb-8 bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 px-6 rounded-lg font-medium hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg hover:shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <div className="flex items-center justify-center space-x-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Realizando Sorteio...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2">
              <span>✨ Realizar Sorteio e Enviar E-mails</span>
            </div>
          )}
        </motion.button>
      )}

      <div className="grid md:grid-cols-1 gap-8">
        <motion.div layout className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-100 mb-6">
            Participantes
          </h2>
          <AnimatePresence>
            {participantes.map((participante, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="backdrop-blur-lg bg-white/5 rounded-xl p-6 border border-gray-700/50"
              >
                <p className="text-xl font-medium text-gray-100">
                  {participante.nome}
                </p>
                <p className="text-gray-400">{participante.email}</p>
                <p className="text-gray-300 mt-2">
                  Deseja: {participante.presente}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {showSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg"
        >
          ✨ Sorteio realizado e e-mails enviados com sucesso!
        </motion.div>
      )}
    </motion.div>
  );
}
