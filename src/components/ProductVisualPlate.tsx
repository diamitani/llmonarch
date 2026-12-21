import { useState } from 'react';
import { MonarchProduct } from '../data/monarchCatalog';

interface ProductVisualPlateProps {
  product: MonarchProduct;
  aspectClass?: string;
  showCaption?: boolean;
  className?: string;
}

export function ProductVisualPlate({
  product,
  aspectClass = 'aspect-[4/3]',
  showCaption = true,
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
          className="h-full w-full object-cover transition-transform duration-700 monarch-ease group-hover:scale-[1.04]"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center p-6"
          style={{
            background:
              'radial-gradient(circle at 25% 20%, rgba(212,175,55,0.2), transparent 55%), linear-gradient(135deg, #0C1B3A 0%, #060D1F 100%)',
          }}
        >
          <span className="font-display text-lg font-semibold text-[#F4F7FC]">
            {product.name}
          </span>
        </div>
      )}

      {/* Clean measured editorial scrim letting the bespoke photography shine */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D1F]/80 via-[#060D1F]/15 to-transparent"
        aria-hidden="true"
      />

      {showCaption && (
        <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between gap-3">
          <span className="font-mono text-xs tabular-nums text-[#F4F7FC]/85">
            {product.index}
          </span>
          <span className="font-mono text-[11px] text-[#D8E2F2]/90 truncate">
            {product.displayDomain}
          </span>
        </div>
      )}
    </div>
  );
}
