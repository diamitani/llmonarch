import { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { MonarchProduct } from '../data/monarchCatalog';
import { ProductVisualPlate } from './ProductVisualPlate';

interface ToolsSliderProps {
  products: MonarchProduct[];
  onSelectProduct: (productId: string) => void;
}

export function ToolsSlider({ products, onSelectProduct }: ToolsSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const cardWidth = track.firstElementChild?.getBoundingClientRect().width ?? 380;
      const gap = 24;
      const nextIdx = Math.round(track.scrollLeft / (cardWidth + gap));
      setActiveIndex(Math.max(0, Math.min(products.length - 1, nextIdx)));
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, [products.length]);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(products.length - 1, index));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(clamped);
    }
  };

  return (
    <section
      id="portfolio-slider"
      className="border-b border-[#A9C7F2]/14 bg-[#060D1F] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Section header & Hitbox-style directional slider controls */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-medium text-[#A9C7F2]">
              Portfolio Showcase · Eight Vertical Platforms
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-4xl">
              Tools and platforms built for everyday life
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start md:self-auto">
            <span className="font-mono text-xs tabular-nums text-[#9BB0CF]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#A9C7F2]/20 bg-[#0C1B3A] text-[#F4F7FC] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Previous platform"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex >= products.length - 1}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#A9C7F2]/20 bg-[#0C1B3A] text-[#F4F7FC] transition-colors duration-200 hover:border-[#D4AF37]/60 hover:text-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Next platform"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal snap slider track */}
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          role="region"
          aria-label="Monarch vertical tools and platforms slider"
        >
          {products.map((product) => (
            <article
              key={product.id}
              className="group flex w-[86vw] max-w-[410px] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-[#A9C7F2]/14 bg-[#0C1B3A] transition-transform duration-200 monarch-ease hover:-translate-y-1 hover:border-[#D4AF37]/40 sm:w-[390px]"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product.id)}
                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D4AF37]"
              >
                <ProductVisualPlate product={product} aspectClass="aspect-[16/10]" />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs text-[#9BB0CF]">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.role}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.id)}
                    className="mb-2.5 block text-left font-display text-xl font-semibold tracking-tight text-[#F4F7FC] transition-colors duration-150 group-hover:text-[#E5C158]"
                  >
                    {product.name}
                  </button>

                  <p className="text-sm leading-relaxed text-[#B8C7E0]">
                    {product.shortSummary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#A9C7F2]/12 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F7FC] whitespace-nowrap transition-colors duration-150 hover:text-[#D4AF37]"
                  >
                    <span>Read Writeup</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {product.externalUrl && (
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#D4AF37] whitespace-nowrap transition-colors duration-150 hover:text-[#E5C158]"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Minimal architectural progress bar segments */}
        <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Select platform slide">
          {products.map((product, idx) => (
            <button
              key={product.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Jump to ${product.name}`}
              onClick={() => scrollToIndex(idx)}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
                idx === activeIndex
                  ? 'bg-[#D4AF37]'
                  : 'bg-[#A9C7F2]/18 hover:bg-[#A9C7F2]/35'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
