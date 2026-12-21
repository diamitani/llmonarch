import { useState } from 'react';
import { MonarchProduct } from '../data/monarchCatalog';

interface ProductVisualPlateProps {
  product: MonarchProduct;
  aspectClass?: string;
  showIndexOverlay?: boolean;
  className?: string;
}

function ProductMotifSvg({ id, tone }: { id: string; tone: 'gold' | 'blue' }) {
  const stroke = tone === 'gold' ? '#D4AF37' : '#A9C7F2';
  const secondary = tone === 'gold' ? '#A9C7F2' : '#D4AF37';

  switch (id) {
    case 'legalus':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" aria-hidden="true">
          <path d="M32 10V54" stroke={stroke} strokeWidth="1.5" />
          <path d="M16 20H48" stroke={stroke} strokeWidth="1.5" />
          <path d="M16 20L10 34H22L16 20Z" stroke={secondary} strokeWidth="1.4" />
          <path d="M48 20L42 34H54L48 20Z" stroke={secondary} strokeWidth="1.4" />
          <path d="M22 54H42" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'healthie':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" aria-hidden="true">
          <rect x="12" y="12" width="40" height="40" rx="8" stroke={stroke} strokeWidth="1.5" />
          <path d="M32 21V43M21 32H43" stroke={secondary} strokeWidth="2" />
        </svg>
      );
    case 'govserve':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" aria-hidden="true">
          <path d="M12 24L32 12L52 24H12Z" stroke={stroke} strokeWidth="1.5" />
          <path d="M18 28V46M27 28V46M37 28V46M46 28V46" stroke={secondary} strokeWidth="1.5" />
          <path d="M12 50H52" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'civic-pie':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" aria-hidden="true">
          <circle cx="32" cy="32" r="20" stroke={stroke} strokeWidth="1.5" />
          <path d="M32 12V32L49 42" stroke={secondary} strokeWidth="1.5" />
          <path d="M32 32L18 46" stroke={stroke} strokeWidth="1.4" strokeDasharray="3 3" />
        </svg>
      );
    case 'train-lola':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" aria-hidden="true">
          <path d="M12 36L23 36L28 20L36 46L41 32L52 32" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="22" stroke={secondary} strokeWidth="1.2" strokeOpacity="0.65" />
        </svg>
      );
    case 'credit-fixer':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" aria-hidden="true">
          <path d="M16 44A18 18 0 1 1 48 44" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M32 36L43 24" stroke={secondary} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="32" cy="36" r="3" fill={stroke} />
        </svg>
      );
    case 'sentinel':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" aria-hidden="true">
          <path d="M12 46L24 34L33 40L52 18" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M43 18H52V27" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 52H52" stroke={secondary} strokeWidth="1.2" strokeOpacity="0.65" />
        </svg>
      );
    case 'letsvibeai':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" aria-hidden="true">
          <rect x="12" y="14" width="40" height="36" rx="4" stroke={stroke} strokeWidth="1.5" />
          <path d="M24 27L19 32L24 37M40 27L45 32L40 37M35 25L29 39" stroke={secondary} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-10 h-10" aria-hidden="true">
          <polygon points="32,10 52,22 52,42 32,54 12,42 12,22" stroke={stroke} strokeWidth="1.5" />
          <circle cx="32" cy="32" r="8" stroke={secondary} strokeWidth="1.5" />
        </svg>
      );
  }
}

export function ProductVisualPlate({
  product,
  aspectClass = 'aspect-[16/10]',
  showIndexOverlay = true,
  className = '',
}: ProductVisualPlateProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#0A1733] ${aspectClass} ${className}`}
    >
      {!imgFailed ? (
        <img
          src={product.imageUrl}
          alt={product.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 monarch-ease group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 25% 20%, rgba(212,175,55,0.18), transparent 55%), linear-gradient(135deg, #0C1B3A 0%, #060D1F 100%)',
          }}
        />
      )}

      {/* Measured contrast scrim */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1F]/90 via-[#060D1F]/35 to-[#060D1F]/15"
        aria-hidden="true"
      />

      {/* Subtle architectural hairline frame + bespoke product emblem */}
      <div className="pointer-events-none absolute inset-4 flex flex-col justify-between border border-[#A9C7F2]/15 p-4">
        <div className="flex items-start justify-between">
          {showIndexOverlay ? (
            <span className="font-mono text-xs tabular-nums text-[#D8E2F2]/85">
              {product.index}
            </span>
          ) : (
            <span />
          )}
          <div className="flex h-12 w-12 items-center justify-center bg-[#060D1F]/70 backdrop-blur-sm border border-[#A9C7F2]/20">
            <ProductMotifSvg id={product.id} tone={product.accentTone} />
          </div>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-[#A9C7F2]/90 truncate">
              {product.displayDomain}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
