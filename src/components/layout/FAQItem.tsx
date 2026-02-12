"use client"; // Required for useState and animations

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react"; // Fixed import

interface FAQProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden transition-all hover:shadow-md">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-8 py-6 flex items-center justify-between text-left outline-none"
      >
        <h4 className={`text-lg font-bold transition-colors duration-300 ${
          isOpen ? 'text-emerald-600' : 'text-emerald-900'
        }`}>
          {question}
        </h4>
        
        <motion.div 
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`p-2 rounded-full transition-colors duration-300 ${
            isOpen ? 'bg-yellow-500 text-emerald-900' : 'bg-slate-100 text-emerald-600'
          }`}
        >
          <Plus size={20} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-8 pb-6 border-t border-slate-50 pt-4">
              <p className="text-slate-600 leading-relaxed">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}