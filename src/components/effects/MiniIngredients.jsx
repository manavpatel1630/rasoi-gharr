import { useId } from 'react';

// Compact, realistic miniature ingredient visuals used strictly by VegetableDropEffect.
export function MiniIngredient({ type, className = 'w-full h-full' }) {
  const uid = useId().replace(/:/g, '');

  switch (type) {
    case 'tomato':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <defs>
            <radialGradient id={`${uid}-skin`} cx="42%" cy="38%" r="58%">
              <stop offset="0%" stopColor="#E0523B" />
              <stop offset="68%" stopColor="#B8301E" />
              <stop offset="100%" stopColor="#7C1A10" />
            </radialGradient>
            <radialGradient id={`${uid}-pulp`} cx="48%" cy="44%" r="54%">
              <stop offset="0%" stopColor="#EC6C51" />
              <stop offset="65%" stopColor="#CB3E29" />
              <stop offset="100%" stopColor="#9B2618" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="40" r="34" fill={`url(#${uid}-skin)`} />
          <circle cx="40" cy="40" r="29" fill={`url(#${uid}-pulp)`} />
          <path d="M40 40 C32 28 20 28 20 38 C20 46 30 46 40 40 Z" fill="#8C1E12" opacity="0.78" />
          <path d="M40 40 C48 28 60 28 60 38 C60 46 50 46 40 40 Z" fill="#8C1E12" opacity="0.78" />
          <path d="M40 40 C31 50 26 60 36 62 C44 63 44 50 40 40 Z" fill="#8C1E12" opacity="0.72" />
          <path d="M40 40 C49 50 54 60 44 62 C36 63 36 50 40 40 Z" fill="#8C1E12" opacity="0.72" />
          <ellipse cx="28" cy="36" rx="2.1" ry="1.1" transform="rotate(-24 28 36)" fill="#F3C97A" />
          <ellipse cx="52" cy="36" rx="2.1" ry="1.1" transform="rotate(24 52 36)" fill="#F3C97A" />
          <ellipse cx="35" cy="54" rx="2" ry="1.1" transform="rotate(62 35 54)" fill="#F3C97A" />
          <ellipse cx="45" cy="54" rx="2" ry="1.1" transform="rotate(-62 45 54)" fill="#F3C97A" />
          <path d="M25 22 C31 17 39 16 46 18" stroke="#FFDAD0" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        </svg>
      );

    case 'chilli':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <defs>
            <linearGradient id={`${uid}-chi`} x1="16" y1="18" x2="66" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D64933" />
              <stop offset="48%" stopColor="#9E2216" />
              <stop offset="100%" stopColor="#5C0E0A" />
            </linearGradient>
          </defs>
          <path d="M20 22 C14 16 12 11 18 8" stroke="#5A6336" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M19 21 C26 16 37 22 45 33 C55 46 63 59 70 69 C57 63 41 54 29 41 C20 31 16 25 19 21 Z" fill={`url(#${uid}-chi)`} />
          <path d="M27 24 C35 31 44 43 53 54" stroke="#F5A690" strokeWidth="1.9" strokeLinecap="round" opacity="0.52" />
          <ellipse cx="22" cy="23" rx="3.8" ry="2.8" transform="rotate(-32 22 23)" fill="#586135" />
        </svg>
      );

    case 'coriander':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <defs>
            <linearGradient id={`${uid}-leaf`} x1="16" y1="10" x2="66" y2="68" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8DB47B" />
              <stop offset="52%" stopColor="#4F7B43" />
              <stop offset="100%" stopColor="#284725" />
            </linearGradient>
          </defs>
          <path d="M40 71 C40 60 39 50 39 44" stroke="#5C854E" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M39 45 C30 45 21 42 17 35 C15 31 19 28 22 31 C20 26 23 21 28 24 C26 18 33 15 37 20 C39 13 44 12 46 19 C51 14 58 18 55 24 C60 21 65 26 61 31 C65 34 63 39 58 41 C51 45 45 46 39 45 Z"
            fill={`url(#${uid}-leaf)`}
          />
          <path d="M39 44 L39 21 M39 38 L26 30 M39 36 L52 28" stroke="#B9D4AB" strokeWidth="1.1" strokeLinecap="round" opacity="0.62" />
          <path d="M38 56 C32 56 26 53 23 48 C22 45 26 44 29 46 C33 49 36 52 38 56 Z" fill="#47713C" opacity="0.9" />
        </svg>
      );

    case 'onion':
    default:
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none">
          <defs>
            <radialGradient id={`${uid}-on`} cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#F5E6EC" />
              <stop offset="68%" stopColor="#B86B8B" />
              <stop offset="100%" stopColor="#722B4A" />
            </radialGradient>
          </defs>
          <circle cx="40" cy="40" r="33" stroke="#6E2847" strokeWidth="3.8" fill={`url(#${uid}-on)`} />
          <circle cx="40" cy="40" r="27" stroke="#8E3F61" strokeWidth="2" fill="#F2E2EA" />
          <circle cx="40" cy="40" r="21" stroke="#A85578" strokeWidth="1.8" fill="#F7ECF1" />
          <circle cx="40" cy="40" r="15" stroke="#BC6E8E" strokeWidth="1.5" fill="#FAF3F6" />
          <circle cx="40" cy="40" r="8" stroke="#9F4E70" strokeWidth="1.2" fill="#EFE0E7" />
          <path d="M21 27 C25 19 33 15 41 15" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
  }
}
