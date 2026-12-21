import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react';
import {
  MONARCH_PRODUCTS,
  MonarchProduct,
  ProductCategory,
} from '../data/monarchCatalog';

interface CompareViewProps {
  onSelectProduct: (productId: string) => void;
  onAskAgent: (product: MonarchProduct) => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'Flagship',
  'Law & Civic',
  'Health & Fitness',
  'Finance & Credit',
  'AI Education',
];

export function CompareView({ onSelectProduct, onAskAgent }: CompareViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');

  const visibleProducts =
    selectedCategory === 'All'
      ? MONARCH_PRODUCTS
      : MONARCH_PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="bg-[#060D1F] py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header */}
        <div className="mb-10 max-w-2xl">
          <p className="mb-2.5 text-sm font-medium text-[#A9C7F2]">
            Portfolio Matrix · Monarch Super Intelligent Holdings
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#F4F7FC] sm:text-5xl">
            Compare every Monarch platform
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#B8C7E0]">
            Side-by-side directory of our flagship agent and eight vertical consumer web
            apps—filter by domain, inspect what each tool delivers, or launch directly to
            the live site.
          </p>
        </div>

        {/* Interactive segmented filter bar */}
        <div
          className="mb-8 flex flex-wrap items-center gap-1.5 rounded-lg border border-[#A9C7F2]/14 bg-[#0C1B3A] p-1.5"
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
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'bg-[#D4AF37] text-[#060D1F] font-semibold'
                    : 'text-[#B8C7E0] hover:text-[#F4F7FC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Comparison matrix table */}
        <div className="overflow-x-auto rounded-lg border border-[#A9C7F2]/16 bg-[#0C1B3A]">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#A9C7F2]/16 text-xs font-mono text-[#9BB0CF]">
                <th className="py-4 pl-6 pr-4 font-medium">No.</th>
                <th className="px-4 py-4 font-medium">Platform</th>
                <th className="px-4 py-4 font-medium">Category & Format</th>
                <th className="px-4 py-4 font-medium">Core User Outcome</th>
                <th className="px-4 py-4 font-medium">Destination</th>
                <th className="py-4 pl-4 pr-6 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#A9C7F2]/12 text-sm">
              {visibleProducts.map((product) => (
                <tr
                  key={product.id}
                  className="transition-colors duration-150 hover:bg-[#102D69]/35"
                >
                  <td className="py-5 pl-6 pr-4 font-mono text-xs tabular-nums text-[#9BB0CF] align-top">
                    {product.index}
                  </td>
                  <td className="px-4 py-5 align-top">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product.id)}
                      className="text-left font-display text-base font-semibold text-[#F4F7FC] hover:text-[#E5C158]"
                    >
                      {product.name}
                    </button>
                    <p className="mt-0.5 text-xs text-[#A9C7F2]">{product.role}</p>
                  </td>
                  <td className="px-4 py-5 align-top">
                    <p className="text-sm text-[#D8E2F2]">{product.category}</p>
                    <p className="mt-0.5 text-xs text-[#9BB0CF]">{product.platformType}</p>
                  </td>
                  <td className="max-w-sm px-4 py-5 align-top text-sm leading-relaxed text-[#B8C7E0]">
                    {product.headline}
                  </td>
                  <td className="px-4 py-5 align-top font-mono text-xs text-[#A9C7F2]">
                    {product.displayDomain}
                  </td>
                  <td className="py-5 pl-4 pr-6 align-top">
                    <div className="flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#F4F7FC] whitespace-nowrap hover:text-[#D4AF37]"
                      >
                        <span>Writeup</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                      {product.externalUrl ? (
                        <a
                          href={product.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-[#D4AF37] px-3 py-1.5 text-xs font-semibold text-[#060D1F] whitespace-nowrap transition-colors hover:bg-[#E5C158]"
                        >
                          <span>Visit</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAskAgent(product)}
                          className="inline-flex items-center gap-1 rounded-md bg-[#D4AF37] px-3 py-1.5 text-xs font-semibold text-[#060D1F] whitespace-nowrap transition-colors hover:bg-[#E5C158]"
                        >
                          <MessageSquare className="h-3 w-3" />
                          <span>Launch</span>
                        </button>
                      )}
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
