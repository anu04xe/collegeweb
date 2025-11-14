import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface LoadingCurtainProps {
  onComplete: () => void;
}

const LoadingCurtain = ({ onComplete }: LoadingCurtainProps) => {
  const [showCurtain, setShowCurtain] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShowCurtain(false);
      setTimeout(onComplete, 2000);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] flex bg-black">
      {/* Left Curtain */}
      <motion.div
        className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-r from-black via-gray-900 to-black"
        initial={{ x: 0 }}
        animate={{ x: showCurtain ? 0 : "-100%" }}
        transition={{ duration: 2, ease: [0.65, 0, 0.35, 1] }}
      >
        <div className="absolute right-0 top-0 h-full w-2 bg-gold shadow-[0_0_40px_rgba(255,215,0,0.8)]" />
      </motion.div>

      {/* Right Curtain */}
      <motion.div
        className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-black via-gray-900 to-black"
        initial={{ x: 0 }}
        animate={{ x: showCurtain ? 0 : "100%" }}
        transition={{ duration: 2, ease: [0.65, 0, 0.35, 1] }}
      >
        <div className="absolute left-0 top-0 h-full w-2 bg-gold shadow-[0_0_40px_rgba(255,215,0,0.8)]" />
      </motion.div>

      {/* Logo */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-20"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: showCurtain ? 1 : 0, scale: showCurtain ? 1 : 0.9 }}
        transition={{ duration: 1.2 }}
      >
        <div className="text-center">
          <h1 className="text-7xl md:text-9xl font-extrabold gold-gradient bg-clip-text text-transparent text-glow-strong">
            IGNITIA
          </h1>

          <motion.p
            className="text-3xl md:text-4xl text-gold-light mt-4 tracking-wider"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Welcomes You
          </motion.p>

          <motion.p
            className="text-xl md:text-3xl text-gold-light mt-2 tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            2K26
          </motion.p>

          <motion.div
            className="mt-6 flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <div className="w-3 h-3 rounded-full bg-gold animate-glow-pulse" />
            <div className="w-3 h-3 rounded-full bg-gold animate-glow-pulse animation-delay-200" />
            <div className="w-3 h-3 rounded-full bg-gold animate-glow-pulse animation-delay-400" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoadingCurtain;
