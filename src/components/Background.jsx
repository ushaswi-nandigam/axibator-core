import React from 'react';
import { Sparkles, Target, Zap, Rocket } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Background = () => {
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#F8F9F9]">
      {/* Target Design Radial Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(1,83,82,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(22,160,133,0.06),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(243,156,18,0.05),transparent_50%)]" />

      {/* Animated Blur Blobs */}
      <motion.div 
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[500px] h-[500px] bg-gradient-to-br from-[#16A085]/20 to-[#015352]/20 rounded-full blur-[100px]"
        style={{ left: '20%', top: '20%', transform: 'translate(-50%, -50%)' }}
      />
      <motion.div 
        animate={{ opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute w-[400px] h-[400px] bg-gradient-to-br from-[#F39C12]/15 to-[#FCD76A]/15 rounded-full blur-[100px]"
        style={{ right: '20%', bottom: '20%', transform: 'translate(50%, 50%)' }}
      />

      {/* Grid with Radial Mask */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#015352_1px,transparent_1px),linear-gradient(to_bottom,#015352_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-5" />

      {/* Parallax Floating Icons */}
      <motion.div style={{ y: yParallax }} className="absolute inset-0">
        <FloatingIcon icon={Sparkles} top="10%" left="5%" delay={0} size={32} color="text-[#16A085]" />
        <FloatingIcon icon={Target} top="20%" right="8%" delay={1} size={32} color="text-[#015352]" />
        <FloatingIcon icon={Zap} bottom="25%" left="8%" delay={2} size={32} color="text-[#F39C12]" />
        <FloatingIcon icon={Rocket} bottom="15%" right="10%" delay={0.5} size={32} color="text-[#16A085]" />
      </motion.div>
    </div>
  );
};

const FloatingIcon = ({ icon: Icon, top, left, right, bottom, delay, size, color }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ 
      opacity: [0.1, 0.3, 0.1],
      y: [0, -20, 0],
    }}
    transition={{
      opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay },
      y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay },
    }}
    style={{ top, left, right, bottom, position: 'absolute' }}
    className="hidden lg:block pointer-events-none"
  >
    <Icon className={color} size={size} strokeWidth={1.5} />
  </motion.div>
);

export default Background;

