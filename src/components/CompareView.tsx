import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  MONARCH_PRODUCTS,
  PORTFOLIO_CATEGORIES,
  ProductCategory,
} from '../data/monarchCatalog';

interface CompareViewProps {
  onSelectProduct: (productId: string) => void;
}

const CATEGORIES: ProductCategory[] = PORTFOLIO_CATEGORIES;

export function CompareView({ onSelectProduct }: CompareViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');

  const visibleProducts =
    selectedCategory === 'All'
      ? MONARCH_PRODUCTS
      : MONARCH_PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="bg-[#FAF7F0] py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header */}
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-[13px] font-medium text-[#8A6A0F]">
            Portfolio Matrix · Monarch Super Intelligent Holdings
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-[#14213D] sm:text-5xl">
            Compare every Monarch platform.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#3A4763]">
            Side-by-side overview of all {MONARCH_PRODUCTS.length} vertical consumer,
            creator, and business web applications—filter by domain, read any writeup, or
            launch directly to the live site.
          </p>
        </div>

        {/* Interactive segmented filter bar */}
        <div
          className="mb-8 flex w-fit flex-wrap items-center gap-1.5 rounded-xl border border-[#14213D]/14 bg-[#FFFFFF] p-1.5"
          role="tablist"
          aria-label="Filter platforms by category"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'bg-[#D4AF37] text-[#14213D] font-semibold'
                    : 'text-[#45536E] hover:text-[#14213D]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Comparison matrix table */}
        <div className="overflow-x-auto rounded-2xl border border-[#14213D]/16 bg-[#FFFFFF]">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#14213D]/16 font-mono text-xs text-[#5B6880]">
                <th className="py-4 pl-6 pr-4 font-medium">No.</th>
                <th className="px-4 py-4 font-medium">Platform</th>
                <th className="px-4 py-4 font-medium">Category &amp; Format</th>
                <th className="px-4 py-4 font-medium">Core User Outcome</th>
                <th className="px-4 py-4 font-medium">Live Domain</th>
                <th className="py-4 pl-4 pr-6 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#14213D]/12 text-sm">
              {visibleProducts.map((product) => (
                <tr
                  key={product.id}
                  className="transition-colors duration-150 hover:bg-[#E9E2D2]/35"
                >
                  <td className="py-5 pl-6 pr-4 align-top font-mono text-xs tabular-nums text-[#5B6880]">
                    {product.index}
                  </td>
                  <td className="px-4 py-5 align-top">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id)}
                      className="text-left font-display text-base font-semibold text-[#14213D] hover:text-[#6F540A]"
                    >
                      {product.name}
                    </button>
                    <p className="mt-0.5 text-xs text-[#4A5A7A]">{product.role}</p>
                  </td>
                  <td className="px-4 py-5 align-top">
                    <p className="text-sm text-[#2E3B56]">{product.category}</p>
                    <p className="mt-0.5 text-xs text-[#5B6880]">{product.platformType}</p>
                  </td>
                  <td className="max-w-sm px-4 py-5 align-top text-sm leading-relaxed text-[#45536E]">
                    {product.headline}
                  </td>
                  <td className="px-4 py-5 align-top font-mono text-xs text-[#4A5A7A]">
                    {product.displayDomain}
                  </td>
                  <td className="py-5 pl-4 pr-6 align-top">
                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#14213D] whitespace-nowrap hover:text-[#8A6A0F]"
                      >
                        <span>Writeup</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                      <a
                        href={product.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-xs font-semibold text-[#14213D] whitespace-nowrap transition-colors hover:bg-[#E5C158]"
                      >
                        <span>Visit</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
