import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './CookingEffects.css';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .rg-sizzle-card, .rg-sizzle-btn, .rg-interactive';
const INPUT_SELECTOR = 'input, textarea, select, [contenteditable="true"]';

const MAX_PARTICLES = 24;

export default function SpatulaCursor() {
  const [enabled, setEnabled] = useState(false);
  const [inside, setInside] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [onInput, setOnInput] = useState(false);
  const [stirring, setStirring] = useState(false);

  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const lastTrailRef = useRef({ x: 0, y: 0, t: 0 });
  const stirTimerRef = useRef(null);

  // Zero-rerender spring tracking for cursor position & natural direction tilt
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const rawRot = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 520, damping: 38, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 520, damping: 38, mass: 0.45 });
  const velocityRot = useSpring(rawRot, { stiffness: 260, damping: 24 });

  // Enable strictly on fine-pointer desktops & respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const evaluate = () => {
      const fine = window.matchMedia('(pointer: fine)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const active = fine && !reduced;
      setEnabled(active);
      document.body.classList.toggle('rg-spatula-active', active);
    };

    evaluate();
    const mqPointer = window.matchMedia('(pointer: fine)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    mqPointer.addEventListener?.('change', evaluate);
    mqReduced.addEventListener?.('change', evaluate);

    return () => {
      document.body.classList.remove('rg-spatula-active');
      mqPointer.removeEventListener?.('change', evaluate);
      mqReduced.removeEventListener?.('change', evaluate);
    };
  }, []);

  // Lightweight canvas trail renderer (auto-pauses when idle for 0% idle CPU)
  useEffect(() => {
    if (!enabled) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const drawLoop = () => {
      const list = particlesRef.current;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rot += p.vrot;
        p.life -= p.decay;

        if (p.life <= 0) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life) * p.maxAlpha;

        if (p.kind === 'saffron') {
          // Delicate golden saffron spark / crumb
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'herb') {
          // Tiny elongated sage / coriander fleck
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.6, p.size * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Tiny cumin / spice grain
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size * 0.9, -p.size * 0.35, p.size * 1.8, p.size * 0.7);
        }

        ctx.restore();
      }

      if (list.length > 0) {
        rafRef.current = requestAnimationFrame(drawLoop);
      } else {
        rafRef.current = null;
      }
    };

    const spawnParticle = (px, py, dx, dy) => {
      const list = particlesRef.current;
      if (list.length >= MAX_PARTICLES) list.shift();

      const roll = Math.random();
      let kind = 'saffron';
      let color = Math.random() > 0.45 ? '#D2A34A' : '#F2CE7E';
      let size = 1.6 + Math.random() * 1.7;
      let maxAlpha = 0.72;

      if (roll > 0.74) {
        kind = 'herb';
        color = Math.random() > 0.5 ? '#A5B99C' : '#58824E';
        size = 1.9 + Math.random() * 1.3;
        maxAlpha = 0.68;
      } else if (roll > 0.58) {
        kind = 'spice';
        color = '#7C4B27';
        size = 1.4 + Math.random() * 1.1;
        maxAlpha = 0.55;
      }

      list.push({
        x: px + (Math.random() - 0.5) * 10,
        y: py + (Math.random() - 0.5) * 10,
        vx: -dx * 0.04 + (Math.random() - 0.5) * 0.9,
        vy: -dy * 0.04 - 0.25 + (Math.random() - 0.5) * 0.7,
        gravity: 0.025,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.14,
        life: 1,
        decay: 0.022 + Math.random() * 0.015,
        kind,
        color,
        size,
        maxAlpha,
      });

      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(drawLoop);
      }
    };

    const handleMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setInside(true);

      const target = e.target;
      if (target && target.closest) {
        setOnInput(Boolean(target.closest(INPUT_SELECTOR)));
        setHovering(Boolean(target.closest(INTERACTIVE_SELECTOR)));
      }

      const now = performance.now();
      const dx = e.clientX - lastTrailRef.current.x;
      const dy = e.clientY - lastTrailRef.current.y;
      const dist = Math.hypot(dx, dy);

      // Gentle directional tilt clamped organically (-16° to +16°)
      rawRot.set(Math.max(-16, Math.min(16, dx * 0.45)));

      if (dist > 22 && now - lastTrailRef.current.t > 48) {
        spawnParticle(e.clientX + 6, e.clientY + 6, dx, dy);
        lastTrailRef.current = { x: e.clientX, y: e.clientY, t: now };
      }
    };

    const handleDown = () => {
      setStirring(true);
      if (stirTimerRef.current) window.clearTimeout(stirTimerRef.current);
      stirTimerRef.current = window.setTimeout(() => setStirring(false), 320);

      // Tiny celebratory saffron stir fleck burst on click (max 3)
      const cx = rawX.get();
      const cy = rawY.get();
      for (let i = 0; i < 3; i++) {
        spawnParticle(cx + 4, cy + 4, (Math.random() - 0.5) * 28, (Math.random() - 0.5) * 24);
      }
    };

    const handleLeave = () => setInside(false);
    const handleEnter = () => setInside(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (stirTimerRef.current) window.clearTimeout(stirTimerRef.current);
    };
  }, [enabled, rawX, rawY, rawRot]);

  if (!enabled) return null;

  const showSpatula = inside && !onInput;

  return (
    <>
      {/* Subtle saffron & herb stirring trail canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9990]"
        aria-hidden="true"
      />

      {/* Miniature realistic wooden spatula custom cursor */}
      <motion.div
        style={{ x, y }}
        className="fixed top-0 left-0 pointer-events-none z-[9995] will-change-transform"
        aria-hidden="true"
      >
        <motion.div
          style={{
            rotate: velocityRot,
            transformOrigin: '4px 4px',
            marginLeft: '-3px',
            marginTop: '-3px',
          }}
          className="relative w-10 h-10"
        >
          <motion.div
            animate={{
              opacity: showSpatula ? 1 : 0,
              scale: stirring ? 0.88 : hovering ? 1.16 : 1,
              rotate: stirring ? -26 : hovering ? -8 : 0,
            }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            style={{ transformOrigin: '4px 4px' }}
            className="relative w-10 h-10"
          >
            {/* Delicate warm gold aura when hovering interactive buttons/cards */}
            <motion.span
              animate={{ opacity: hovering ? 0.65 : 0, scale: hovering ? 1 : 0.6 }}
              transition={{ duration: 0.22 }}
              className="absolute -left-2 -top-2 w-6 h-6 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(210,163,74,0.55) 0%, rgba(210,163,74,0) 72%)',
              }}
            />

            {/* Crafted miniature sheesham/teak wooden spatula SVG (tip aligned cleanly to hotspot 4,4) */}
            <svg
              viewBox="0 0 44 44"
              className="w-10 h-10 drop-shadow-[0_4px_6px_rgba(15,29,25,0.38)]"
              fill="none"
            >
              <defs>
                <linearGradient id="rgCursorWood" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#D7A16D" />
                  <stop offset="38%" stopColor="#9B6034" />
                  <stop offset="82%" stopColor="#6B3C1D" />
                  <stop offset="100%" stopColor="#4C2812" />
                </linearGradient>
                <linearGradient id="rgCursorEdge" x1="3" y1="8" x2="14" y2="3" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#F0C792" />
                  <stop offset="100%" stopColor="#A96B3A" />
                </linearGradient>
              </defs>

              {/* Beveled flat wooden stirring blade touching cursor hotspot */}
              <path
                d="M3.2 8.2 L9.5 2.8 L17.8 11.4 C19.4 13.1 19 15.6 17.1 17.1 C15.5 18.4 13 18.6 11.4 17 Z"
                fill="url(#rgCursorWood)"
                stroke="#45240F"
                strokeWidth="0.65"
              />
              {/* Front beveled golden sheen edge */}
              <path
                d="M3.8 7.8 L9.3 3.3"
                stroke="url(#rgCursorEdge)"
                strokeWidth="1.25"
                strokeLinecap="round"
              />

              {/* Slender contoured teak handle */}
              <path
                d="M15.4 14.5 L35.2 33.4 C37.2 35.2 35 38.4 32.8 36.2 L13.8 16.4 Z"
                fill="url(#rgCursorWood)"
                stroke="#45240F"
                strokeWidth="0.6"
              />

              {/* Fine wood-grain specular highlight */}
              <path
                d="M16.2 15.2 L33.5 32.2"
                stroke="#E6B684"
                strokeWidth="0.95"
                strokeOpacity="0.6"
                strokeLinecap="round"
              />

              {/* Subtle brass hanging eyelet near tail of handle */}
              <circle cx="33.4" cy="34.2" r="1.4" fill="#172B25" stroke="#D2A34A" strokeWidth="0.7" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}
