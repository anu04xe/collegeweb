import { motion } from "framer-motion";
import CountdownTimer from "./CountdownTimer";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-people-dancing-at-a-party-4387-large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Gold Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.8 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold mb-6">
            <span className="gold-gradient bg-clip-text text-transparent" style={{ textShadow: '0 0 20px hsl(var(--gold) / 0.3)' }}>
              IGNITIA 2K26
            </span>
          </h1>
          <motion.p
            className="text-xl md:text-3xl text-gold-light/80 mb-4 tracking-wider font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.2 }}
          >
            Where Innovation Meets Celebration
          </motion.p>
          <motion.div
            className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-12"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 96, opacity: 1 }}
            transition={{ delay: 3.5, duration: 0.8 }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.8 }}
        >
          <h2 className="text-2xl md:text-3xl text-gold-light/60 mb-8 font-light tracking-wide">
            Celebration begins in:
          </h2>
          <CountdownTimer />
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.2 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <motion.button
              className="px-8 py-4 bg-black border border-gold/40 text-gold font-semibold rounded-lg hover:border-gold hover:shadow-[0_0_15px_rgba(255,215,0,0.2)] transition-all text-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore Events
            </motion.button>
            <motion.button
              className="px-8 py-4 bg-transparent border border-gold/40 text-gold font-semibold rounded-lg hover:border-gold hover:bg-gold/5 transition-all text-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.getElementById("team")?.scrollIntoView({ behavior: "smooth" })}
            >
              Register Now
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 4.5 }, y: { repeat: Infinity, duration: 1.5 } }}
      >
        <div className="w-6 h-10 border-2 border-gold rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-gold rounded-full animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
