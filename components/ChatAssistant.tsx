"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Cpu, Sparkles, User } from "lucide-react";

export const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "ai", content: "Greetings, Whale Tier user. Neural analysis is ready. How can I assist your strategy today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll ke pesan paling bawah
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    // 1. Tambah pesan user
    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // 2. Simulasi jawaban AI (Dummy Logic)
    setTimeout(() => {
      let aiResponse = "I'm analyzing the market clusters for your request...";
      
      if (input.toLowerCase().includes("btc")) aiResponse = "Bitcoin (BTC) is currently showing a strong accumulation pattern near $64k. Bullish sentiment: 92%.";
      if (input.toLowerCase().includes("signal")) aiResponse = "Scanning... Found 3 new Alpha Signals for ETH and SOL. Check the Signals page for entry details.";
      if (input.toLowerCase().includes("hello")) aiResponse = "Hello! Aether AI system online. All neural nodes are synchronized.";

      setMessages((prev) => [...prev, { role: "ai", content: aiResponse }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[500px] bg-surface border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyber-green/10 flex items-center justify-center border border-cyber-green/20">
                  <Cpu size={20} className="text-cyber-green" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-white uppercase italic tracking-tighter">Aether AI</h3>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-cyber-green rounded-full animate-pulse" />
                    <span className="text-[10px] text-cyber-green font-bold uppercase tracking-widest">Neural Link Active</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Chat Body */}
            <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-4 bg-gradient-to-b from-transparent to-black/20 scroll-smooth">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${
                    msg.role === "user" 
                    ? "bg-cyber-green text-black font-bold rounded-tr-none" 
                    : "bg-white/5 border border-white/5 text-gray-300 rounded-tl-none"
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/5 p-4 rounded-2xl rounded-tl-none">
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-cyber-green rounded-full animate-bounce" />
                      <div className="w-1 h-1 bg-cyber-green rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1 h-1 bg-cyber-green rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-deep-gray/50 border-t border-white/5">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="relative"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about BTC, signals, or strategy..."
                  className="w-full bg-surface border border-white/10 rounded-2xl py-3 pl-4 pr-12 text-xs focus:outline-none focus:border-cyber-green/50 transition-all text-white font-medium placeholder:text-gray-600"
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-cyber-green rounded-xl flex items-center justify-center text-black hover:scale-105 transition-transform"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 ${
          isOpen ? "bg-white text-black rotate-90" : "bg-cyber-green text-black"
        }`}
      >
        {isOpen ? <X size={24} /> : <Sparkles size={24} className="animate-pulse" />}
      </motion.button>
    </div>
  );
};