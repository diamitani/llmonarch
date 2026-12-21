import { useState, useEffect, useCallback } from 'react';
import { Header, AppView } from './components/Header';
import { HomeView } from './components/HomeView';
import { PlatformsDirectoryView } from './components/PlatformsDirectoryView';
import { ProductDetailView } from './components/ProductDetailView';
import { CompareView } from './components/CompareView';
import { PhilosophyContactView } from './components/PhilosophyContactView';
import { Footer } from './components/Footer';
import {
  MONARCH_PRODUCTS,
  ProductCategory,
  getProductById,
} from './data/monarchCatalog';

function parseHashLocation(): { view: AppView; productId: string | null } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === 'home') {
    return { view: 'home', productId: null };
  }
  if (raw.startsWith('product/')) {
    const id = raw.slice('product/'.length);
    if (getProductById(id)) {
      return { view: 'product', productId: id };
    }
  }
  if (raw === 'platforms' || raw === 'compare' || raw === 'about' || raw === 'contact') {
    return { view: raw, productId: null };
  }
  return { view: 'home', productId: null };
}

export default function App() {
  const initial = parseHashLocation();
  const [activeView, setActiveView] = useState<AppView>(initial.view);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    initial.productId
  );
  const [directoryCategory, setDirectoryCategory] = useState<ProductCategory>('All');

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashLocation();
      setActiveView(next.view);
      setSelectedProductId(next.productId);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const syncHash = (hash: string) => {
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }
  };

  const navigate = useCallback((view: AppView, sectionId?: string) => {
    setActiveView(view);
    if (view !== 'product') {
      setSelectedProductId(null);
      syncHash(view === 'home' ? '#home' : `#${view}`);
    }

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openProduct = useCallback((productId: string) => {
    setSelectedProductId(productId);
    setActiveView('product');
    syncHash(`#product/${productId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openCategory = useCallback((category: ProductCategory) => {
    setDirectoryCategory(category);
    setActiveView('platforms');
    setSelectedProductId(null);
    syncHash('#platforms');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectedProduct = selectedProductId
    ? getProductById(selectedProductId) ?? MONARCH_PRODUCTS[0]
    : MONARCH_PRODUCTS[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#060D1F] text-[#F4F7FC]">
      <Header activeView={activeView} onNavigate={navigate} />

      <main className="flex-1">
        {activeView === 'home' && (
          <HomeView
            onSelectProduct={openProduct}
            onNavigate={navigate}
            onOpenCategory={openCategory}
          />
        )}

        {activeView === 'platforms' && (
          <PlatformsDirectoryView
            activeCategory={directoryCategory}
            onChangeCategory={setDirectoryCategory}
            onSelectProduct={openProduct}
            onNavigateContact={() => navigate('contact')}
          />
        )}

        {activeView === 'product' && (
          <ProductDetailView
            product={selectedProduct}
            onBack={() => navigate('platforms')}
            onSelectProduct={openProduct}
          />
        )}

        {activeView === 'compare' && (
          <CompareView onSelectProduct={openProduct} />
        )}

        {activeView === 'about' && (
          <PhilosophyContactView
            mode="about"
            onExplorePlatforms={() => openCategory('All')}
            onGoToContact={() => navigate('contact')}
          />
        )}

        {activeView === 'contact' && (
          <PhilosophyContactView
            mode="contact"
            onExplorePlatforms={() => openCategory('All')}
            onGoToContact={() => navigate('contact')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onSelectProduct={openProduct} />
    </div>
  );
}
