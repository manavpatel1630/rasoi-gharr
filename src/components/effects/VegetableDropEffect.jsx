import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MiniIngredient } from './MiniIngredients';

const EVENT_NAME = 'rg:veg-drop';
const DROP_TYPES = ['tomato', 'chilli', 'coriander', 'onion'];

/**
 * Trigger a short, gravity-inspired vegetable drop around a clicked discovery button.
 * Intentionally invoked only on selected key CTAs — never globally.
 */
export function triggerVegetableDrop(eventOrCoords) {
  if (typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  let x = window.innerWidth / 2;
  let y = window.innerHeight * 0.45;
  if (eventOrCoords) {
    if (typeof eventOrCoords.clientX === 'number') {
      x = eventOrCoords.clientX;
      y = eventOrCoords.clientY;
    } else if (eventOrCoords.currentTarget?.getBoundingClientRect) {
      const rect = eventOrCoords.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
  }
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { x, y } }));
}

export default function VegetableDropEffect() {
  const [drops, setDrops] = useState([]);
  const timersRef = useRef([]);
  const seqRef = useRef(0);

  useEffect(() => {
    const onDrop = (e) => {
      const originX = e.detail?.x ?? window.innerWidth / 2;
      const originY = e.detail?.y ?? window.innerHeight * 0.4;
      const count = window.innerWidth < 640 ? 6 : 8;
      const now = Date.now();

      const batch = Array.from({ length: count }).map((_, i) => {
        const type = DROP_TYPES[(seqRef.current + i) % DROP_TYPES.length];
        seqRef.current += 1;
        const spreadX = (i - (count - 1) / 2) * (window.innerWidth < 640 ? 34 : 52) + (Math.random() - 0.5) * 28;
        const startX = Math.max(24, Math.min(window.innerWidth - 24, originX + spreadX * 0.55));
        const startY = Math.max(16, originY - 120 - Math.random() * 75);
        const dropDist = Math.min(window.innerHeight - startY - 38, 220 + Math.random() * 110);
        const size = type === 'tomato' ? 36 : 30 + Math.round(Math.random() * 10);

        return {
          id: `vd-${now}-${i}-${Math.random()}`,
          type,
          startX,
          startY,
          driftX: spreadX * 0.65,
          dropDist,
          bounceDist: Math.round(dropDist * 0.14),
          startRot: Math.round((Math.random() - 0.5) * 80),
          endRot: Math.round((Math.random() - 0.5) * 320),
          delay: i * 0.045,
          size,
        };
      });

      setDrops((prev) => [...prev.slice(-12), ...batch]);

      const batchIds = new Set(batch.map((b) => b.id));
      const t = window.setTimeout(() => {
        setDrops((prev) => prev.filter((item) => !batchIds.has(item.id)));
      }, 1650);
      timersRef.current.push(t);
    };

    window.addEventListener(EVENT_NAME, onDrop);
    return () => {
      window.removeEventListener(EVENT_NAME, onDrop);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-[9980] select-none"
      aria-hidden="true"
    >
      <AnimatePresence>
        {drops.map((d) => (
          <motion.div
            key={d.id}
            style={{ width: d.size, height: d.size }}
            className="fixed top-0 left-0 will-change-transform drop-shadow-[0_12px_18px_rgba(23,43,37,0.34)]"
            initial={{
              x: d.startX - d.size / 2,
              y: d.startY,
              rotate: d.startRot,
              scale: 0.65,
              opacity: 0,
            }}
            animate={{
              x: d.startX - d.size / 2 + d.driftX,
              y: [d.startY, d.startY + d.dropDist, d.startY + d.dropDist - d.bounceDist, d.startY + d.dropDist],
              rotate: d.endRot,
              scale: [0.65, 1.04, 0.98, 0.85],
              opacity: [0, 1, 1, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.25,
              delay: d.delay,
              times: [0, 0.52, 0.72, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <MiniIngredient type={d.type} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
