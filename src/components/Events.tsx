import { motion } from "framer-motion";
import { Music, Users, Code, Sparkles } from "lucide-react";
import { useState } from "react";
import RegistrationModal from "./RegistrationModal";
import { Button } from "@/components/ui/button";

const Events = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const events = [
    {
      icon: <Sparkles className="w-16 h-16" />,
      title: "Chopstick Marble Race",
      description: "Test your precision and speed in this exciting challenge. Pick up marbles with chopsticks and race against time!",
      category: "Fun Challenge",
    },
    {
      icon: <Music className="w-16 h-16" />,
      title: "Battle of Bands",
      description: "Showcase your musical talent on the grand stage. Rock the house and win amazing prizes!",
      category: "Music Competition",
    },
    {
      icon: <Users className="w-16 h-16" />,
      title: "Imposter Challenge",
      description: "Who's the imposter? Test your deduction skills in this thrilling social game inspired by popular games.",
      category: "Interactive Game",
    },
    {
      icon: <Code className="w-16 h-16" />,
      title: "Develop Group",
      description: "Collaborate with fellow developers to build innovative solutions. Hackathon meets creativity!",
      category: "Tech Competition",
    },
  ];

  return (
    <>
      <section id="events" className="py-20 px-4 bg-black">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4">
              <span className="gold-gradient bg-clip-text text-transparent">
                EPIC Events
              </span>
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-4" />
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the thrill of competition and creativity
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
            {events.map((event, index) => (
              <motion.div
                key={event.title}
                className="premium-card p-8 rounded-xl border border-gold/20 hover:border-gold/40 transition-all group overflow-hidden relative"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {/* Subtle shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                
                <div className="text-gold mb-6 group-hover:text-gold-light transition-colors relative">
                  {event.icon}
                </div>

                <div className="text-xs uppercase tracking-wider text-gold/70 mb-2">
                  {event.category}
                </div>

                <h3 className="text-2xl font-bold mb-3 text-gold transition-all">
                  {event.title}
                </h3>

                <p className="text-muted-foreground/80 mb-6">
                  {event.description}
                </p>

                <div className="h-0.5 w-0 bg-gradient-to-r from-gold to-gold-light group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              className="text-2xl text-gold-light mb-8 font-light tracking-wider"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ...More Events Coming Soon...
            </motion.p>

            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-black border border-gold/40 text-gold hover:border-gold hover:shadow-[0_0_15px_rgba(255,215,0,0.2)] font-semibold text-lg px-12 py-6 rounded-lg transition-all"
            >
              Register Now
            </Button>
          </motion.div>
        </div>
      </section>

      <RegistrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Events;
