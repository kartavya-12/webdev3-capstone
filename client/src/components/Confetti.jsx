import { useEffect, useState } from 'react';

const COLORS = ['#FF5FA2', '#D9C8FF', '#FFF3B0', '#CFF5E7', '#C9E9FF', '#FFD6E8', '#FF9F43', '#6C5CE7'];

export default function Confetti({ active, onDone }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!active) return;
    const newPieces = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      duration: 1.5 + Math.random() * 2,
      delay: Math.random() * 0.8,
      size: 6 + Math.random() * 10,
      shape: Math.random() > 0.5 ? '50%' : '2px'
    }));
    setPieces(newPieces);
    const timer = setTimeout(() => {
      setPieces([]);
      onDone?.();
    }, 3500);
    return () => clearTimeout(timer);
  }, [active]);

  if (!pieces.length) return null;

  return (
    <div className="confetti-wrapper" aria-hidden="true">
      {pieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            borderRadius: p.shape,
            '--duration': `${p.duration}s`,
            animationDelay: `${p.delay}s`
          }}
        />
      ))}
    </div>
  );
}
