import { motion } from "framer-motion";
import { Target, Lightbulb, Heart, Trophy } from "lucide-react";

const About = () => {
  const cards = [
    {
      icon: <Target className="w-12 h-12" />,
      title: "Our Vision",
      description: "To create a platform that celebrates innovation, creativity, and cultural diversity, inspiring the next generation of leaders and changemakers.",
    },
    {
      icon: <Lightbulb className="w-12 h-12" />,
      title: "Our Mission",
      description: "Bringing together brilliant minds to showcase talent, foster collaboration, and ignite passion for technology and culture.",
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: "Our Values",
      description: "Excellence, inclusivity, innovation, and community. We believe in creating experiences that leave lasting impressions.",
    },
    {
      icon: <Trophy className="w-12 h-12" />,
      title: "Our Legacy",
      description: "Five years of unforgettable celebrations, countless memories, and a tradition of excellence that continues to grow stronger.",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-black via-black/95 to-black">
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
              About Ignitia 2K26
            </span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              className="premium-card p-8 rounded-xl border border-gold/20 hover:border-gold/40 transition-all group overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.01 }}
            >
              <div className="text-gold mb-4 group-hover:text-gold-light transition-colors">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gold transition-all">
                {card.title}
              </h3>
              <p className="text-muted-foreground/80 leading-relaxed">
                {card.description}
              </p>
              <div className="mt-4 h-0.5 w-0 bg-gradient-to-r from-gold to-gold-light group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-xl text-foreground max-w-3xl mx-auto leading-relaxed">
            Join us for an unforgettable experience where technology meets culture,
            innovation meets tradition, and dreams become reality. Ignitia 2K26 is
            not just an event—it's a movement.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
