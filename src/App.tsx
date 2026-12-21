import { useState, useEffect, useCallback } from 'react';
import { Header, AppView } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProductDetailView } from './components/ProductDetailView';
import { MonarchAgentView } from './components/MonarchAgentView';
import { CompareView } from './components/CompareView';
import { PhilosophyContactView } from './components/PhilosophyContactView';
import { Footer } from './components/Footer';
import {
  MONARCH_PRODUCTS,
  MonarchProduct,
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
  if (raw === 'agent' || raw === 'compare' || raw === 'philosophy') {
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
  const [pendingAgentProduct, setPendingAgentProduct] =
    useState<MonarchProduct | null>(null);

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

  const askAgentAboutProduct = useCallback((product: MonarchProduct) => {
    setPendingAgentProduct(product);
    setActiveView('agent');
    setSelectedProductId(null);
    syncHash('#agent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const askAgentWithPrompt = useCallback((prompt: string) => {
    const syntheticProduct: MonarchProduct = {
      ...MONARCH_PRODUCTS[0],
      id: `custom-${Date.now()}`,
      name: 'Monarch Agent',
      starterPrompt: prompt,
    };
    setPendingAgentProduct(syntheticProduct);
    setActiveView('agent');
    setSelectedProductId(null);
    syncHash('#agent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearPendingAgentContext = useCallback(() => {
    setPendingAgentProduct(null);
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
            onAskAgentWithPrompt={askAgentWithPrompt}
            onAskAgentAboutProduct={askAgentAboutProduct}
          />
        )}

        {activeView === 'product' && (
          <ProductDetailView
            product={selectedProduct}
            onBack={() => navigate('home', 'portfolio-slider')}
            onSelectProduct={openProduct}
            onAskAgent={askAgentAboutProduct}
          />
        )}

        {activeView === 'agent' && (
          <MonarchAgentView
            initialProductContext={pendingAgentProduct}
            onClearInitialContext={clearPendingAgentContext}
            onSelectProduct={openProduct}
          />
        )}

        {activeView === 'compare' && (
          <CompareView
            onSelectProduct={openProduct}
            onAskAgent={askAgentAboutProduct}
          />
        )}

        {activeView === 'philosophy' && (
          <PhilosophyContactView onOpenAgent={() => navigate('agent')} />
        )}
      </main>

      <Footer onNavigate={navigate} onSelectProduct={openProduct} />
    </div>
  );
}
