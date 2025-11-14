import { motion } from "framer-motion";
import { Linkedin, Twitter, Instagram } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import AuthModal from "./AuthModal";

const Team = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const team = [
    {
      name: "Arjun Sharma",
      role: "Event Director",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      name: "Priya Patel",
      role: "Technical Head",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      name: "Rahul Verma",
      role: "Cultural Head",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
    {
      name: "Ananya Singh",
      role: "Marketing Lead",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      social: { linkedin: "#", twitter: "#", instagram: "#" },
    },
  ];

  return (
    <>
      <section id="team" className="py-20 px-4 bg-gradient-to-b from-black/95 to-black">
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
              Meet Our Team
            </span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-4" />
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The brilliant minds behind Ignitia 2K26
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                className="premium-card rounded-xl overflow-hidden border border-gold/20 hover:border-gold/40 transition-all group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Social Icons */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={member.social.linkedin}
                      className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-gold/40 hover:border-gold hover:bg-gold/10 transition-all"
                    >
                      <Linkedin className="w-5 h-5 text-gold" />
                    </a>
                    <a
                      href={member.social.twitter}
                      className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-gold/40 hover:border-gold hover:bg-gold/10 transition-all"
                    >
                      <Twitter className="w-5 h-5 text-gold" />
                    </a>
                    <a
                      href={member.social.instagram}
                      className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-gold/40 hover:border-gold hover:bg-gold/10 transition-all"
                    >
                      <Instagram className="w-5 h-5 text-gold" />
                    </a>
                  </div>
                </div>

                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-gold mb-1">{member.name}</h3>
                  <p className="text-sm text-muted-foreground/60">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Register/Login Button */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Button
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-black border border-gold/40 text-gold hover:border-gold hover:shadow-[0_0_15px_rgba(255,215,0,0.2)] font-semibold text-xl px-16 py-8 rounded-lg transition-all"
            >
              Register / Login
            </Button>
          </motion.div>
        </div>
      </section>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
};

export default Team;
