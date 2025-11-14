import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CountdownTimer = () => {
  // 35 DAYS FROM NOW
  const targetDate = Date.now() + 35 * 24 * 60 * 60 * 1000;

  const calculateTimeLeft = () => {
    const now = Date.now();
    const difference = targetDate - now;

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    }

    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-5 md:gap-8">
      {timeUnits.map((unit, idx) => (
        <motion.div
          key={unit.label}
          className="
            bg-black/30 backdrop-blur-xl 
            p-6 md:p-8 rounded-2xl 
            border border-[#c9a44c55] 
            shadow-lg shadow-black/40
            min-w-[110px] md:min-w-[130px] text-center
          "
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.15 }}
          whileHover={{
            scale: 1.05,
            borderColor: "#d8b85f",
            boxShadow: "0 0 20px #d8b85f55",
          }}
        >
          <h2
            className="
              text-4xl md:text-5xl font-extrabold 
              bg-gradient-to-b from-[#fce9a5] to-[#d7b14a] 
              text-transparent bg-clip-text drop-shadow-md
            "
          >
            {unit.value.toString().padStart(2, "0")}
          </h2>

          <p className="text-sm md:text-base text-[#e6cf8a]/80 mt-2 uppercase tracking-widest">
            {unit.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default CountdownTimer;
