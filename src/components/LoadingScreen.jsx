import React from 'react';
import { motion } from 'framer-motion';
import { Wallet } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <motion.div
      className="pw-loader-overlay"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="pw-loader-ring">
        <Wallet size={36} color="#00f0ff" />
      </div>
      <div className="text-3d-hero" style={{ fontSize: '2rem', letterSpacing: '0.12em' }}>
        POCKETWISE
      </div>
      <div style={{ color: '#a5b4fc', fontSize: '0.85rem', letterSpacing: '0.14em' }}>
        SPEND SMART. SAVE MORE. • TEAM FINTECH MINDS
      </div>
    </motion.div>
  );
}
