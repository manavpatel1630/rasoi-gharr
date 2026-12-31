import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './CookingPreloader.css';

const LOADING_MESSAGES = [
  'Preparing something delicious...',
  'Adding a little tadka...',
  'Mixing flavours...',
  'Almost ready to serve...',
];

const AROMA_MOTES = [
  { left: '28%', bottom: '44%', delay: '0.3s', duration: '4.4s', size: 2.5 },
  { left: '42%', bottom: '50%', delay: '1.1s', duration: '3.9s', size: 3 },
  { left: '54%', bottom: '48%', delay: '0.7s', duration: '4.8s', size: 2 },
  { left: '65%', bottom: '45%', delay: '1.8s', duration: '4.1s', size: 3 },
  { left: '36%', bottom: '46%', delay: '2.4s', duration: '4.6s', size: 2 },
  { left: '58%', bottom: '51%', delay: '2.9s', duration: '3.7s', size: 2.5 },
];

export default function CookingPreloader({ onComplete, minDuration = 2900, maxDuration = 4800 }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Lock body scroll while the preloader is visible to prevent layout shifts/scrollbars
  useEffect(() => {
    if (!visible) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  // Orchestrate initialization wait, progress bar, messages, and safe fallback timeout
  useEffect(() => {
    let cancelled = false;
    const effectiveMin = prefersReducedMotion ? 900 : minDuration;
    const effectiveMax = prefersReducedMotion ? 1600 : maxDuration;
    const startTime = performance.now();

    let appReady = false;

    const finish = () => {
      if (cancelled) return;
      setProgress(100);
      setMessageIndex(LOADING_MESSAGES.length - 1);
      window.setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, prefersReducedMotion ? 160 : 320);
    };

    const readyPromise = Promise.allSettled([
      document.fonts?.ready ?? Promise.resolve(),
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => {
            window.addEventListener('load', resolve, { once: true });
            window.setTimeout(resolve, effectiveMax - 400);
          }),
    ]);

    readyPromise.then(() => {
      appReady = true;
    });

    // Smooth visual progress curve synced with initialization
    const tick = window.setInterval(() => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const timeRatio = Math.min(1, elapsed / effectiveMin);
      // Ease out slightly so progress feels warm and deliberate
      const eased = 1 - Math.pow(1 - timeRatio, 2.2);
      const target = appReady ? Math.min(100, Math.round(eased * 100)) : Math.min(92, Math.round(eased * 94));
      setProgress((prev) => (target > prev ? target : prev));

      if (timeRatio < 0.28) setMessageIndex(0);
      else if (timeRatio < 0.56) setMessageIndex(1);
      else if (timeRatio < 0.84) setMessageIndex(2);
      else setMessageIndex(3);

      if (elapsed >= effectiveMin && appReady) {
        window.clearInterval(tick);
        finish();
      }
    }, 60);

    // Hard safety fallback so the preloader can never block the app permanently
    const fallbackTimer = window.setTimeout(() => {
      window.clearInterval(tick);
      finish();
    }, effectiveMax);

    return () => {
      cancelled = true;
      window.clearInterval(tick);
      window.clearTimeout(fallbackTimer);
    };
  }, [minDuration, maxDuration, prefersReducedMotion]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        if (onComplete) onComplete();
      }}
    >
      {visible && (
        <motion.div
          key="rasoi-ghar-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading Rasoi Ghar"
          className="rg-preloader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: prefersReducedMotion ? 1 : 1.03,
            transition: { duration: prefersReducedMotion ? 0.25 : 0.72, ease: [0.22, 1, 0.36, 1] },
          }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {/* Ambient Texture & Warm Hearth Lighting */}
          <div className="rg-preloader-grain" />
          <div className="rg-preloader-vignette" />
          <motion.div
            className="rg-hearth-glow"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="rg-preloader-stage">
            {/* Phase 1 & 2: Kadai, Flame, Spatula, Tadka Bubbles & Rising Steam */}
            <motion.div
              className="rg-kadai-frame"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.86, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Soft ground shadow and burner glow */}
              <div className="rg-kadai-shadow" />
              <div className="rg-burner-flame" />

              {/* Layered organic CSS steam plumes */}
              <div className="rg-steam-layer" aria-hidden="true">
                <div className="rg-steam-plume rg-steam-1" />
                <div className="rg-steam-plume rg-steam-2" />
                <div className="rg-steam-plume rg-steam-3" />
                <div className="rg-steam-plume rg-steam-4" />
                {AROMA_MOTES.map((m, idx) => (
                  <span
                    key={idx}
                    className="rg-mote"
                    style={{
                      left: m.left,
                      bottom: m.bottom,
                      width: `${m.size}px`,
                      height: `${m.size}px`,
                      animationDelay: m.delay,
                      animationDuration: m.duration,
                    }}
                  />
                ))}
              </div>

              {/* Crafted Editorial SVG Indian Kadai & Teak Spatula */}
              <svg
                viewBox="0 0 340 260"
                className="relative z-10 w-full h-full overflow-visible"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  {/* Hammered cast-iron kadai exterior */}
                  <linearGradient id="rgKadaiBody" x1="65" y1="145" x2="275" y2="232" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#3B423D" />
                    <stop offset="28%" stopColor="#1D221F" />
                    <stop offset="68%" stopColor="#111513" />
                    <stop offset="100%" stopColor="#2C322D" />
                  </linearGradient>

                  {/* Warm saffron bounce light along bottom of iron kadai */}
                  <radialGradient id="rgKadaiHeat" cx="50%" cy="94%" r="54%">
                    <stop offset="0%" stopColor="#D2A34A" stopOpacity="0.46" />
                    <stop offset="52%" stopColor="#B16E24" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#111513" stopOpacity="0" />
                  </radialGradient>

                  {/* Inner dark steel wall */}
                  <linearGradient id="rgKadaiRim" x1="60" y1="138" x2="280" y2="156" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6E6455" />
                    <stop offset="22%" stopColor="#2B302C" />
                    <stop offset="52%" stopColor="#D2A34A" stopOpacity="0.65" />
                    <stop offset="78%" stopColor="#2A2E2B" />
                    <stop offset="100%" stopColor="#7C6E58" />
                  </linearGradient>

                  {/* Golden saffron tadka / ghee surface */}
                  <radialGradient id="rgTadkaSurface" cx="46%" cy="46%" r="56%">
                    <stop offset="0%" stopColor="#F2CE7E" />
                    <stop offset="32%" stopColor="#D2A34A" />
                    <stop offset="68%" stopColor="#B37625" />
                    <stop offset="100%" stopColor="#5D3512" />
                  </radialGradient>

                  {/* Aged brass handle sheen */}
                  <linearGradient id="rgBrassHandle" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F1D48F" />
                    <stop offset="45%" stopColor="#D2A34A" />
                    <stop offset="100%" stopColor="#855E1E" />
                  </linearGradient>

                  {/* Sheesham / teak wooden spatula */}
                  <linearGradient id="rgWoodSpatula" x1="150" y1="55" x2="232" y2="165" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#C88E5B" />
                    <stop offset="42%" stopColor="#935931" />
                    <stop offset="82%" stopColor="#663A1D" />
                    <stop offset="100%" stopColor="#4F2C16" />
                  </linearGradient>

                  {/* Specular bubble sheen */}
                  <radialGradient id="rgBubbleGrad" cx="35%" cy="32%" r="65%">
                    <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#E6B85C" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#9E621C" stopOpacity="0.18" />
                  </radialGradient>

                  {/* Clip path for kadai opening so spatula dips seamlessly inside */}
                  <clipPath id="rgOpeningClip">
                    <ellipse cx="170" cy="144" rx="95" ry="24" />
                  </clipPath>

                  {/* Clip path for front rim occlusion over the spatula */}
                  <clipPath id="rgSpatulaFrontClip">
                    <rect x="0" y="0" width="340" height="163" />
                  </clipPath>
                </defs>

                {/* Back inner shadow lip */}
                <ellipse cx="170" cy="144" rx="102" ry="27" fill="#181C1A" stroke="url(#rgKadaiRim)" strokeWidth="3.2" />

                {/* Left Brass Loop Handle */}
                <g>
                  <path
                    d="M72 146 C38 140 34 114 60 116 C69 117 75 126 82 135"
                    stroke="url(#rgBrassHandle)"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M70 144 C41 139 39 118 59 119"
                    stroke="#F8E7B9"
                    strokeWidth="1.2"
                    strokeOpacity="0.65"
                    strokeLinecap="round"
                  />
                  {/* Rivets */}
                  <circle cx="77" cy="142" r="2.2" fill="#D2A34A" />
                  <circle cx="84" cy="147" r="2.2" fill="#A97B2C" />
                </g>

                {/* Right Brass Loop Handle */}
                <g>
                  <path
                    d="M268 146 C302 140 306 114 280 116 C271 117 265 126 258 135"
                    stroke="url(#rgBrassHandle)"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M270 144 C299 139 301 118 281 119"
                    stroke="#F8E7B9"
                    strokeWidth="1.2"
                    strokeOpacity="0.65"
                    strokeLinecap="round"
                  />
                  <circle cx="263" cy="142" r="2.2" fill="#D2A34A" />
                  <circle cx="256" cy="147" r="2.2" fill="#A97B2C" />
                </g>

                {/* Simmering Saffron Tadka & Masala Surface */}
                <ellipse cx="170" cy="146" rx="95" ry="22.5" fill="url(#rgTadkaSurface)" />

                {/* Subtle inner aroma ripple rings */}
                <g clipPath="url(#rgOpeningClip)">
                  <ellipse
                    cx="166"
                    cy="146"
                    rx="32"
                    ry="8"
                    stroke="#F8E5B3"
                    strokeWidth="1"
                    strokeOpacity="0.55"
                    className="rg-ripple"
                  />
                  <ellipse
                    cx="176"
                    cy="148"
                    rx="24"
                    ry="6"
                    stroke="#F8E5B3"
                    strokeWidth="0.9"
                    strokeOpacity="0.45"
                    className="rg-ripple rg-ripple-2"
                  />

                  {/* Gently drifting tadka mustard seeds, cumin, and saffron strands */}
                  <g className="rg-swirl-layer">
                    {/* Saffron strands */}
                    <path d="M134 146 Q142 143 148 147" stroke="#A8381E" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M196 144 Q204 147 211 143" stroke="#9C2F18" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M161 154 Q170 151 177 155" stroke="#B63F22" strokeWidth="1.3" strokeLinecap="round" />
                    {/* Cracked mustard seeds / jeera */}
                    <circle cx="122" cy="148" r="1.7" fill="#2A1D12" />
                    <circle cx="152" cy="142" r="1.5" fill="#261A10" />
                    <circle cx="182" cy="151" r="1.8" fill="#2D1E12" />
                    <circle cx="218" cy="149" r="1.5" fill="#23170E" />
                    <circle cx="144" cy="154" r="1.4" fill="#322114" />
                    <circle cx="204" cy="141" r="1.6" fill="#2A1D12" />
                    {/* Curry leaf silhouettes */}
                    <path d="M114 142 C119 138 125 141 122 146 C118 146 114 145 114 142 Z" fill="#2F4A2C" opacity="0.88" />
                    <path d="M214 152 C220 148 226 151 223 155 C219 156 215 154 214 152 Z" fill="#335230" opacity="0.85" />
                  </g>

                  {/* Organic simmering tadka bubbles */}
                  <circle cx="136" cy="149" r="4.2" fill="url(#rgBubbleGrad)" className="rg-bubble rg-bubble-1" />
                  <circle cx="158" cy="144" r="3.4" fill="url(#rgBubbleGrad)" className="rg-bubble rg-bubble-2" />
                  <circle cx="186" cy="148" r="4.6" fill="url(#rgBubbleGrad)" className="rg-bubble rg-bubble-3" />
                  <circle cx="206" cy="145" r="3.1" fill="url(#rgBubbleGrad)" className="rg-bubble rg-bubble-4" />
                  <circle cx="170" cy="153" r="3.6" fill="url(#rgBubbleGrad)" className="rg-bubble rg-bubble-5" />
                  <circle cx="148" cy="152" r="2.8" fill="url(#rgBubbleGrad)" className="rg-bubble rg-bubble-6" />
                </g>

                {/* Animated Wooden Spatula (Sheesham Palta) dipping cleanly into kadai */}
                <g clipPath="url(#rgSpatulaFrontClip)">
                  <g className="rg-spatula-pivot">
                    {/* Soft handle shadow cast onto kadai rim */}
                    <path
                      d="M167 166 L216 54"
                      stroke="#0D1412"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeOpacity="0.22"
                    />
                    {/* Spatula flat beveled stirring blade */}
                    <path
                      d="M150 154 L173 141 L183 147 L160 174 C156 177 148 171 148 164 Z"
                      fill="url(#rgWoodSpatula)"
                    />
                    {/* Shaft / Handle */}
                    <path
                      d="M174 146 L221 44 C224 38 234 42 231 49 L182 151 Z"
                      fill="url(#rgWoodSpatula)"
                    />
                    {/* Fine wood grain & bevel highlight */}
                    <path
                      d="M177 144 L224 44"
                      stroke="#E0A976"
                      strokeWidth="1.4"
                      strokeOpacity="0.58"
                      strokeLinecap="round"
                    />
                    <path
                      d="M180 148 L227 47"
                      stroke="#4B2814"
                      strokeWidth="0.9"
                      strokeOpacity="0.45"
                      strokeLinecap="round"
                    />
                    {/* Small hanging eyelet hole at top of handle */}
                    <circle cx="222" cy="52" r="2.1" fill="#172B25" fillOpacity="0.72" />
                    {/* Subtle golden ghee sheen at the dipped tip */}
                    <path
                      d="M150 157 Q161 154 170 157 L162 170 Q154 170 150 163 Z"
                      fill="#E8BD68"
                      fillOpacity="0.42"
                    />
                  </g>
                </g>

                {/* Front Cast-Iron Kadai Curved Belly (occludes bottom of spatula realistically) */}
                <path
                  d="M68 144 C71 214 116 236 170 236 C224 236 269 214 272 144 C244 166 208 171 170 171 C132 171 96 166 68 144 Z"
                  fill="url(#rgKadaiBody)"
                />
                {/* Warm saffron stove reflection along lower curve */}
                <path
                  d="M72 152 C78 214 119 235 170 235 C221 235 262 214 268 152 C240 168 206 171 170 171 C134 171 100 168 72 152 Z"
                  fill="url(#rgKadaiHeat)"
                />

                {/* Hammered surface micro-highlights */}
                <ellipse cx="118" cy="184" rx="14" ry="5" fill="#F5F0E6" fillOpacity="0.045" transform="rotate(14 118 184)" />
                <ellipse cx="136" cy="202" rx="10" ry="3.5" fill="#F5F0E6" fillOpacity="0.035" transform="rotate(10 136 202)" />
                <ellipse cx="222" cy="182" rx="13" ry="4.5" fill="#D2A34A" fillOpacity="0.06" transform="rotate(-14 222 182)" />
                <ellipse cx="204" cy="206" rx="12" ry="3.5" fill="#D2A34A" fillOpacity="0.045" transform="rotate(-8 204 206)" />

                {/* Front sculpted metallic rim highlight */}
                <path
                  d="M68 144 C96 166 132 171 170 171 C208 171 244 166 272 144"
                  stroke="url(#rgKadaiRim)"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                {/* Thin upper golden lip reflection */}
                <path
                  d="M84 152 C110 166 140 169 170 169 C200 169 230 166 256 152"
                  stroke="#F5D793"
                  strokeWidth="0.9"
                  strokeOpacity="0.45"
                  strokeLinecap="round"
                />

                {/* Curved base foot ring */}
                <ellipse cx="170" cy="233" rx="34" ry="5" fill="#0B110F" stroke="#363B37" strokeWidth="1" />
              </svg>
            </motion.div>

            {/* Phase 3: Elegant Brand Reveal */}
            <motion.div
              className="mt-2 sm:mt-4 text-center px-4"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#D2A34A]/90 font-medium mb-2.5">
                Heritage Culinary Studio
              </p>

              <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-[0.22em] rg-brand-wordmark pl-[0.22em]">
                RASOI GHAR
              </h1>

              {/* Animated decorative gold divider */}
              <div className="my-4 flex items-center justify-center gap-3">
                <motion.span
                  className="h-[1px] bg-gradient-to-r from-transparent to-[#D2A34A]"
                  initial={prefersReducedMotion ? { width: 52 } : { width: 0 }}
                  animate={{ width: 64 }}
                  transition={{ duration: 0.8, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.span
                  className="w-2 h-2 rotate-45 border border-[#D2A34A] bg-[#D2A34A]/25"
                  initial={prefersReducedMotion ? { scale: 1 } : { scale: 0, rotate: 0 }}
                  animate={{ scale: 1, rotate: 45 }}
                  transition={{ duration: 0.45, delay: 0.82 }}
                />
                <motion.span
                  className="h-[1px] bg-gradient-to-l from-transparent to-[#D2A34A]"
                  initial={prefersReducedMotion ? { width: 52 } : { width: 0 }}
                  animate={{ width: 64 }}
                  transition={{ duration: 0.8, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <motion.p
                className="font-serif italic text-sm sm:text-base text-[#E8EEE5]/88 tracking-wide"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.92 }}
              >
                Every Recipe Tells a Story.
              </motion.p>
            </motion.div>

            {/* Phase 4: Dynamic Cooking Messages & Hairline Progress Indicator */}
            <motion.div
              className="mt-9 w-full max-w-[270px] sm:max-w-[300px] flex flex-col items-center gap-3"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0, ease: 'easeOut' }}
            >
              <div className="h-5 flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={messageIndex}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="text-xs sm:text-[13px] text-[#A5B99C] tracking-[0.06em] whitespace-nowrap"
                  >
                    {LOADING_MESSAGES[messageIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="w-full h-[2px] rounded-full bg-white/12 overflow-hidden">
                <div className="rg-progress-fill" style={{ width: `${progress}%` }} />
              </div>

              <span className="text-[10px] tracking-[0.22em] text-[#D2A34A]/80 font-medium tabular-nums">
                {progress}%
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
