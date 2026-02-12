"use client";
import { motion } from "framer-motion";

const partners = [
  "GreenTech", "OrganicCert", "FarmerPride", "EcoHarvest", "PureSoil", "AgriGlobal"
];

export function LogoTicker() {
  return (
    <div className="py-12 bg-white border-y border-slate-100 overflow-hidden">
      <div className="container mx-auto px-6 mb-6">
        <p className="text-center text-sm font-bold uppercase tracking-widest text-slate-400">
          Trusted by Industry Leaders
        </p>
      </div>
      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,transparent)]">
        <motion.div 
          animate={{ x: "-50%" }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex flex-none gap-16 pr-16"
        >
          {[...partners, ...partners].map((partner, index) => (
            <div key={index} className="text-3xl font-black text-slate-200 hover:text-emerald-600 transition-colors cursor-default">
              {partner}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}