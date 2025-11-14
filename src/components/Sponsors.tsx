import { motion } from "framer-motion";
import { Mail, FileText, TrendingUp, Eye, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const Sponsors = () => {
  const sponsors = [
    { name: "Ranchit Finance", category: "Gold Sponsor" },
    { name: "Rahul Sweets", category: "Silver Sponsor" },
    { name: "Tanishq", category: "Platinum Sponsor" },
    { name: "Deep Weather", category: "Bronze Sponsor" },
  ];

  const benefits = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Reach",
      description: "Access to 5000+ students and professionals",
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Visibility",
      description: "Prime branding across all event platforms",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Targeted Audience",
      description: "Direct engagement with tech-savvy youth",
    },
  ];

  return (
    <section id="sponsors" className="py-20 px-4 bg-black">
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
              Our Sponsors
            </span>
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-4" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Partnering with excellence for an unforgettable experience
          </p>
        </motion.div>

        {/* Sponsors Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {sponsors.map((sponsor, index) => (
            <motion.div
              key={sponsor.name}
              className="premium-card p-6 rounded-lg text-center border border-gold/20 hover:border-gold/40 transition-all group"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="text-4xl font-bold text-gold mb-2 transition-all">
                {sponsor.name.charAt(0)}
              </div>
              <h3 className="text-lg font-semibold text-gold-light mb-1">
                {sponsor.name}
              </h3>
              <p className="text-xs text-muted-foreground/60">{sponsor.category}</p>
              <div className="mt-3 h-0.5 w-0 bg-gradient-to-r from-gold to-gold-light group-hover:w-full transition-all duration-500 mx-auto" />
            </motion.div>
          ))}
        </div>

        {/* Become a Sponsor */}
        <motion.div
          className="premium-card p-8 rounded-xl border border-gold/30 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-center mb-8">
            <span className="gold-gradient bg-clip-text text-transparent">
              Become a Sponsor
            </span>
          </h3>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
            <Button
              className="bg-black border border-gold/40 text-gold hover:border-gold hover:shadow-[0_0_15px_rgba(255,215,0,0.2)] font-semibold px-8 py-6 text-lg transition-all"
              onClick={() => window.location.href = "mailto:sponsors@ignitia2k26.com"}
            >
              <Mail className="w-5 h-5 mr-2" />
              Contact Us
            </Button>
            <Button
              className="bg-transparent border border-gold/40 text-gold hover:border-gold hover:bg-gold/5 font-semibold px-8 py-6 text-lg transition-all"
            >
              <FileText className="w-5 h-5 mr-2" />
              View Package
            </Button>
          </div>
        </motion.div>

        {/* Why Sponsor Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12 text-gold">
            Why Sponsor Us?
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="text-center p-6 rounded-lg border border-gold/20 hover:border-gold/40 transition-all group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="text-gold mb-4 flex justify-center group-hover:text-gold-light transition-colors">
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-bold text-gold mb-2 transition-all">
                  {benefit.title}
                </h4>
                <p className="text-muted-foreground/80">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Sponsors;
