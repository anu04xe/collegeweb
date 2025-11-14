import { useState, useEffect } from "react";
import LoadingCurtain from "@/components/LoadingCurtain";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MouseTrail from "@/components/MouseTrail";
import About from "@/components/About";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import Sponsors from "@/components/Sponsors";
import Team from "@/components/Team";

const Index = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user has seen the loading animation
    const hasSeenLoading = sessionStorage.getItem("hasSeenLoading");
    if (hasSeenLoading) {
      setLoading(false);
    }
  }, []);

  const handleLoadingComplete = () => {
    setLoading(false);
    sessionStorage.setItem("hasSeenLoading", "true");
  };

  return (
    <div className="min-h-screen bg-black text-foreground">
      {loading && <LoadingCurtain onComplete={handleLoadingComplete} />}
      
      {!loading && (
        <>
          <MouseTrail />
          <Navbar />
          <Hero />
          <About />
          <Events />
          <Gallery />
          <Sponsors />
          <Team />
          
          {/* Footer */}
          <footer className="py-8 px-4 border-t border-gold/30 bg-black">
            <div className="container mx-auto text-center">
              <p className="text-muted-foreground">
                © 2026 Ignitia 2K26. All rights reserved.
              </p>
              <p className="text-gold mt-2">
                Where Innovation Meets Celebration
              </p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default Index;
