import { motion } from 'framer-motion';

export function BrandLogo({ dark = false, compact = false, showTagline = false }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
          dark
            ? 'bg-[#1F3931] border-[#D2A34A]/60 text-[#D2A34A]'
            : 'bg-[#172B25] border-[#D2A34A]/40 text-[#D2A34A]'
        }`}
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 12h14a7 7 0 0 1-14 0Z" strokeLinejoin="round" />
          <path d="M3 12h18" strokeLinecap="round" />
          <path d="M9.5 8.5c0-1.5 1-2.2 1-3.5" strokeLinecap="round" />
          <path d="M14.5 8.5c0-1.5 1-2.2 1-3.5" strokeLinecap="round" />
          <path d="M8 20h8" strokeLinecap="round" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif text-lg sm:text-xl font-semibold tracking-tight ${
              dark ? 'text-[#F5F0E6]' : 'text-[#172B25]'
            }`}
          >
            Rasoi Ghar
          </span>
          {showTagline && (
            <span
              className={`text-[10px] tracking-[0.2em] uppercase mt-1 ${
                dark ? 'text-[#A5B99C]' : 'text-[#525A52]'
              }`}
            >
              Every Recipe Tells a Story
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  action = null,
}) {
  const isCenter = align === 'center';
  return (
    <div
      className={`flex flex-col ${
        isCenter ? 'items-center text-center mx-auto max-w-2xl' : 'md:flex-row md:items-end md:justify-between gap-4'
      } mb-10 md:mb-14`}
    >
      <div className={isCenter ? '' : 'max-w-2xl'}>
        {eyebrow && (
          <div className={`inline-flex items-center gap-2.5 mb-3 ${isCenter ? 'justify-center' : ''}`}>
            <span className="h-[1px] w-7 bg-[#D2A34A]" />
            <span
              className={`text-xs font-semibold tracking-[0.22em] uppercase ${
                dark ? 'text-[#D2A34A]' : 'text-[#B18432]'
              }`}
            >
              {eyebrow}
            </span>
            {isCenter && <span className="h-[1px] w-7 bg-[#D2A34A]" />}
          </div>
        )}
        <h2
          className={`font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.12] ${
            dark ? 'text-[#F5F0E6]' : 'text-[#172B25]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-3.5 text-base sm:text-[17px] leading-relaxed ${
              dark ? 'text-[#E8EEE5]/80' : 'text-[#525A52]'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && !isCenter && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function ScrollReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
