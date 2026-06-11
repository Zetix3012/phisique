import { motion } from "framer-motion";
import { Heart, Atom } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Atom className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-gray-900">
              Bac STI2D Physique-Chimie
            </span>
          </div>

          <div className="flex items-center gap-1 text-sm text-gray-500">
            <span>Fait avec</span>
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
            >
              <Heart className="w-4 h-4 text-red-400 fill-red-400" />
            </motion.div>
            <span>pour les terminales STI2D</span>
          </div>

          <p className="text-xs text-gray-400">
            © 2025 — Bon courage pour le bac ! 🎓
          </p>
        </div>
      </div>
    </footer>
  );
}
