import { useEffect, useState } from "react";
import { Music, Zap, Star, Sparkles } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  icon: React.ReactNode;
  dx: number;
  dy: number;
}

const MouseTrail = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [nextId, setNextId] = useState(0);

  const maxParticles = 6;

  const icons = [
    <Music className="text-gold/90 drop-shadow-[0_0_8px_rgba(255,215,0,0.7)]" size={38} />,
    <Zap className="text-gold-light/90 drop-shadow-[0_0_8px_rgba(255,230,150,0.7)]" size={38} />,
    <Star className="text-gold/90 drop-shadow-[0_0_8px_rgba(255,215,0,0.7)]" size={38} />,
    <Sparkles className="text-gold-light/90 drop-shadow-[0_0_8px_rgba(255,230,150,0.7)]" size={38} />,
  ];

  // 8-direction splatter vectors
  const directions = [
    { dx: 0, dy: -1 },  // up
    { dx: 0, dy: 1 },   // down
    { dx: -1, dy: 0 },  // left
    { dx: 1, dy: 0 },   // right
    { dx: -0.7, dy: -0.7 }, // up-left
    { dx: 0.7, dy: -0.7 },  // up-right
    { dx: -0.7, dy: 0.7 },  // down-left
    { dx: 0.7, dy: 0.7 },   // down-right
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const randomIcon = icons[Math.floor(Math.random() * icons.length)];
      const dir = directions[Math.floor(Math.random() * directions.length)];

      const newParticle: Particle = {
        id: nextId,
        x: e.clientX,
        y: e.clientY,
        icon: randomIcon,
        dx: dir.dx,
        dy: dir.dy,
      };

      setParticles((prev) => [...prev.slice(-maxParticles + 1), newParticle]);
      setNextId((prev) => prev + 1);

      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== newParticle.id));
      }, 1800);
    };

    let lastTime = 0;
    const throttledMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime > 200) {
        handleMouseMove(e);
        lastTime = now;
      }
    };

    window.addEventListener("mousemove", throttledMouseMove);
    return () => window.removeEventListener("mousemove", throttledMouseMove);
  }, [nextId]);


  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute"
          style={{
            left: p.x,
            top: p.y,
            animation: `fadeOut 1.8s ease-out forwards, 
                        scatter-${p.id} 1.8s ease-out forwards`,
          }}
        >
          {p.icon}
        </div>
      ))}

      <style>
        {`
          @keyframes fadeOut {
            0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(0.4); }
          }
        `}

        ${
          // Generate unique scatter animations for each particle
          particles
            .map(
              (p) => `
            @keyframes scatter-${p.id} {
              0% {
                transform: translate(-50%, -50%) scale(1);
              }
              100% {
                transform: translate(
                  calc(-50% + ${p.dx * 60}px),
                  calc(-50% + ${p.dy * 60}px)
                ) scale(0.4);
              }
            }
          `
            )
            .join("\n")
        }
      </style>
    </div>
  );
};

export default MouseTrail;
