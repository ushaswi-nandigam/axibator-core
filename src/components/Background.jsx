import React from 'react';
import { motion } from 'framer-motion';

const Background = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#FFFFFF]">
      {/* Subtle radial gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(66,128,244,0.07),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(66,128,244,0.05),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(217,217,217,0.3),transparent_60%)]" />

      {/* Animated soft blue blob – top left */}
      <motion.div
        animate={{ opacity: [0.06, 0.14, 0.06], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] bg-[#4280F4]/30"
        style={{ left: '-10%', top: '-10%' }}
      />

      {/* Animated soft gray blob – bottom right */}
      <motion.div
        animate={{ opacity: [0.04, 0.1, 0.04], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px] bg-[#D9D9D9]/60"
        style={{ right: '-8%', bottom: '-8%' }}
      />

      {/* Dot-grid background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #000000 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
    </div>
  );
};

export default Background;


