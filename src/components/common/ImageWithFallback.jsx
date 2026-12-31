import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspect = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#E8EEE5] ${aspect} ${className}`}>
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#172B25] to-[#1F3931] text-[#D2A34A] p-4 text-center">
          <UtensilsCrossed className="w-8 h-8 mb-2 opacity-80" />
          <span className="font-serif text-sm text-[#F5F0E6] opacity-90">{alt || 'Rasoi Ghar'}</span>
        </div>
      )}
    </div>
  );
}
