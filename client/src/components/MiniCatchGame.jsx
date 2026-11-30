import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';

const ITEMS = [
  { emoji: '🍓', pts: 10, good: true },
  { emoji: '🍬', pts: 15, good: true },
  { emoji: '🐠', pts: 20, good: true },
  { emoji: '⭐', pts: 30, good: true },
  { emoji: '👁️', pts: 25, good: true },
  { emoji: '🍄', pts: -15, good: false }
];

export default function MiniCatchGame({ compact = false }) {
  const canvasRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [combo, setCombo] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('whimsi-highscore') || '0', 10);
  });
  const [statusMsg, setStatusMsg] = useState('Catch drops! Avoid 🍄');

  const stateRef = useRef({
    cartX: 130,
    cartW: 48,
    keys: { left: false, right: false },
    drops: [],
    popups: [],
    score: 0,
    combo: 0,
    lastSpawn: 0
  });

  // Keyboard listeners
  useEffect(() => {
    const onKeyDown = (e) => {
      if (!playing) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = true;
      }
    };
    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        stateRef.current.keys.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        stateRef.current.keys.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [playing]);

  // Countdown timer
  useEffect(() => {
    if (!playing) return;
    if (timeLeft <= 0) {
      setPlaying(false);
      const finalScore = stateRef.current.score;
      setHighScore(prev => {
        const best = Math.max(prev, finalScore);
        localStorage.setItem('whimsi-highscore', String(best));
        return best;
      });
      setStatusMsg(finalScore >= 80 ? 'GG! Supreme Collector :3c' : 'Nice haul! Play again?');
      return;
    }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [playing, timeLeft]);

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const drawCart = (x, y) => {
      // Strawberry-ribbed living cart
      ctx.fillStyle = '#E64848';
      ctx.strokeStyle = '#1E162B';
      ctx.lineWidth = 2.5;
      ctx.fillRect(x, y, 48, 24);
      ctx.strokeRect(x, y, 48, 24);

      // Third eye on top
      ctx.fillStyle = '#FFF8E7';
      ctx.beginPath();
      ctx.arc(x + 24, y - 3, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#3B4CCA';
      ctx.beginPath();
      ctx.arc(x + 24, y - 3, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Two main eyes
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x + 8, y + 5, 10, 9);
      ctx.fillRect(x + 30, y + 5, 10, 9);
      ctx.fillStyle = '#1E162B';
      ctx.fillRect(x + 12, y + 8, 4, 4);
      ctx.fillRect(x + 34, y + 8, 4, 4);

      // Wheels
      ctx.fillStyle = '#2B9EB3';
      ctx.beginPath();
      ctx.arc(x + 12, y + 28, 5, 0, Math.PI * 2);
      ctx.arc(x + 36, y + 28, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    };

    const render = (now) => {
      const st = stateRef.current;
      const W = canvas.width;
      const H = canvas.height;

      // Sky-to-ocean pixel gradient
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#8CD8F8');
      grad.addColorStop(0.75, '#CDE6C3');
      grad.addColorStop(1, '#4B7F52');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Subtle pixel grid
      ctx.strokeStyle = 'rgba(30,22,43,0.06)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 20) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }

      if (playing) {
        if (st.keys.left) st.cartX = Math.max(4, st.cartX - 5.2);
        if (st.keys.right) st.cartX = Math.min(W - st.cartW - 4, st.cartX + 5.2);

        // Spawn drops
        if (now - st.lastSpawn > 520) {
          const item = ITEMS[Math.floor(Math.random() * ITEMS.length)];
          st.drops.push({
            ...item,
            x: 18 + Math.random() * (W - 36),
            y: -16,
            speed: 2.1 + Math.random() * 1.8
          });
          st.lastSpawn = now;
        }

        // Update drops
        const cartTop = H - 40;
        st.drops = st.drops.filter(d => {
          d.y += d.speed;
          const hit = d.y + 10 >= cartTop && d.y - 10 <= cartTop + 24 && d.x >= st.cartX - 8 && d.x <= st.cartX + st.cartW + 8;
          if (hit) {
            if (d.good) {
              st.combo += 1;
              const bonus = st.combo >= 3 ? Math.floor(d.pts * 1.5) : d.pts;
              st.score += bonus;
              st.popups.push({ x: d.x, y: cartTop - 10, text: `+${bonus}`, color: '#1E162B', life: 28 });
            } else {
              st.combo = 0;
              st.score = Math.max(0, st.score + d.pts);
              st.popups.push({ x: d.x, y: cartTop - 10, text: `${d.pts}`, color: '#D92B4B', life: 28 });
            }
            setScore(st.score);
            setCombo(st.combo);
            return false;
          }
          return d.y < H + 20;
        });

        // Draw drops
        ctx.font = '22px serif';
        ctx.textAlign = 'center';
        st.drops.forEach(d => ctx.fillText(d.emoji, d.x, d.y));

        // Popups
        ctx.font = 'bold 13px monospace';
        st.popups = st.popups.filter(p => {
          p.y -= 1.1;
          p.life -= 1;
          ctx.fillStyle = p.color;
          ctx.fillText(p.text, p.x, p.y);
          return p.life > 0;
        });
      }

      drawCart(st.cartX, H - 40);
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [playing]);

  const startGame = () => {
    stateRef.current = {
      cartX: 126,
      cartW: 48,
      keys: { left: false, right: false },
      drops: [],
      popups: [],
      score: 0,
      combo: 0,
      lastSpawn: 0
    };
    setScore(0);
    setCombo(0);
    setTimeLeft(25);
    setStatusMsg('Use ← → or move mouse!');
    setPlaying(true);
  };

  const handlePointerMove = (e) => {
    if (!playing || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * canvasRef.current.width;
    stateRef.current.cartX = Math.max(4, Math.min(canvasRef.current.width - 52, relX - 24));
  };

  return (
    <div style={{ width: '100%' }}>
      {/* HUD strip */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#1E162B',
        color: '#FFE58F',
        padding: '0.35rem 0.65rem',
        borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
        border: '2px solid #1E162B',
        fontFamily: 'var(--font-pixel)',
        fontSize: '0.66rem'
      }}>
        <span>PTS: {score} {combo >= 3 ? `🔥x${combo}` : ''}</span>
        <span>⏱ {timeLeft}s</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
          <Trophy size={11} /> {highScore}
        </span>
      </div>

      {/* Canvas stage */}
      <div style={{ position: 'relative', border: '2px solid #1E162B', borderTop: 'none', borderRadius: '0 0 var(--radius-sm) var(--radius-sm)', overflow: 'hidden' }}>
        <canvas
          ref={canvasRef}
          width={300}
          height={compact ? 175 : 205}
          onMouseMove={handlePointerMove}
          onTouchMove={e => {
            if (e.touches[0]) handlePointerMove(e.touches[0]);
          }}
          style={{ width: '100%', height: 'auto', display: 'block', cursor: playing ? 'ew-resize' : 'default' }}
        />

        {!playing && (
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(30, 22, 43, 0.58)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.6rem',
            padding: '0.75rem',
            textAlign: 'center'
          }}>
            <div className="pixel-speech-bubble" style={{ marginTop: 0, fontSize: '0.68rem', padding: '0.45rem 0.75rem' }}>
              {statusMsg}
            </div>
            <button type="button" className="btn btn-primary btn-sm" onClick={startGame}>
              {timeLeft === 0 ? <><RotateCcw size={13} /> PLAY AGAIN</> : <><Play size={13} /> PLAY MINI-GAME</>}
            </button>
          </div>
        )}
      </div>

      {/* Touch / click controls */}
      {playing && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '0.45rem' }}>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ background: '#FFFFFF', color: '#1E162B' }}
            onMouseDown={() => { stateRef.current.keys.left = true; }}
            onMouseUp={() => { stateRef.current.keys.left = false; }}
            onMouseLeave={() => { stateRef.current.keys.left = false; }}
            onTouchStart={() => { stateRef.current.keys.left = true; }}
            onTouchEnd={() => { stateRef.current.keys.left = false; }}
          >
            ◀ LEFT
          </button>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ background: '#FFFFFF', color: '#1E162B' }}
            onMouseDown={() => { stateRef.current.keys.right = true; }}
            onMouseUp={() => { stateRef.current.keys.right = false; }}
            onMouseLeave={() => { stateRef.current.keys.right = false; }}
            onTouchStart={() => { stateRef.current.keys.right = true; }}
            onTouchEnd={() => { stateRef.current.keys.right = false; }}
          >
            RIGHT ▶
          </button>
        </div>
      )}
    </div>
  );
}
