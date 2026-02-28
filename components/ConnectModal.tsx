"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wallet } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectModal = ({ isOpen, onClose }: ModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop (Latar belakang gelap) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Konten Modal */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-surface border border-white/10 w-full max-w-md rounded-3xl p-8 overflow-hidden shadow-2xl"
          >
            {/* Header Modal */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-cyber-green/10 rounded-lg">
                  <Wallet size={20} className="text-cyber-green" />
                </div>
                <h3 className="text-xl font-bold text-white">Connect Wallet</h3>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
              Pilih provider wallet lo untuk mulai trading dengan sinyal AI AETHER.
            </p>

            {/* Wallet Options (Hanya Frame Dulu) */}
            <div className="space-y-3">
               <button className="w-full bg-white/5 hover:bg-white/10 border border-white/5 p-4 rounded-2xl flex items-center justify-between transition-all group">
                 <span className="font-bold text-white group-hover:text-cyber-green">MetaMask</span>
                 <div className="w-8 h-8 bg-orange-500/10 rounded-lg" />
               </button>
               <button className="w-full bg-white/5 hover:bg-white/10 border border-white/5 p-4 rounded-2xl flex items-center justify-between transition-all group">
                 <span className="font-bold text-white group-hover:text-cyber-green">Phantom</span>
                 <div className="w-8 h-8 bg-purple-500/10 rounded-lg" />
               </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};