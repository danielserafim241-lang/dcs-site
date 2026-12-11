"use client";

import { useEffect, useState, useRef } from "react";

interface Particle {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
}

interface Square {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
}

export function BackgroundParticles({ count = 20, squareCount = 15 }) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [squares, setSquares] = useState<Square[]>([]);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    // Generate random particles on client side only
    const particlesArray = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 10,
    }));
    setParticles(particlesArray);

    const squaresArray = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 6 + Math.random() * 8,
    }));
    setSquares(squaresArray);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute w-2 h-2 bg-dcs-accent/20 rounded-sm animate-float"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
      {/* Squares - generated from state to avoid hydration mismatch */}
      {squares.map((s) => (
        <div
          key={s.id}
          className="absolute w-3 h-3 bg-dcs-accent/10 border border-dcs-accent/20 rotate-45 animate-pulse"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}