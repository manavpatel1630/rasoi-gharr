import { useState, useRef, useEffect } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';

export default function LanguageSelector({ dark = false }) {
  const { lang, setLang, languages, currentLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
          dark
            ? 'border-white/20 text-[#F5F0E6] hover:border-[#D2A34A] bg-white/5'
            : 'border-[#172B25]/15 text-[#172B25] hover:border-[#D2A34A] bg-white/70'
        }`}
        aria-label="Select Language"
      >
        <Globe className="w-3.5 h-3.5 text-[#D2A34A]" />
        <span>{currentLanguage.short}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 mt-2 w-44 rounded-xl bg-white shadow-xl border border-[#172B25]/10 py-1.5 z-50"
          >
            {languages.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2 text-left text-sm transition-colors ${
                  lang === item.code
                    ? 'bg-[#E8EEE5] text-[#172B25] font-semibold'
                    : 'text-[#252925] hover:bg-[#F5F0E6]'
                }`}
              >
                <div>
                  <p className="leading-tight">{item.nativeLabel}</p>
                  <p className="text-[11px] text-[#525A52]">{item.label}</p>
                </div>
                {lang === item.code && <Check className="w-4 h-4 text-[#172B25]" />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
