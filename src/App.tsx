/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { FilterPanel } from './components/FilterPanel';
import { ProductCard } from './components/ProductCard';
import { CartModal } from './components/CartModal';
import { CheckoutModal } from './components/CheckoutModal';
import { OrdersModal } from './components/OrdersModal';
import { SupportChatbox } from './components/SupportChatbox';
import { SupportTeamModal } from './components/SupportTeamModal';
import { AuthPage } from './components/AuthPage';
import { Product, CartItem, Preferences, Order } from './types';
import { getFashionSuggestions } from './services/ai';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [preferences, setPreferences] = useState<Preferences>({
    wearType: 'Casual',
    weather: 'Summer',
    gender: 'Female',
    priceSort: '',
    color: '',
    size: '',
    brand: ''
  });
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isTeamOpen, setIsTeamOpen] = useState(false);

  const fetchSuggestions = async () => {
    if (!user) return;
    setLoading(true);
    try {
      let items = await getFashionSuggestions(preferences);
      if (preferences.priceSort === 'lowToHigh') {
        items = items.sort((a, b) => a.price - b.price);
      } else if (preferences.priceSort === 'highToLow') {
        items = items.sort((a, b) => b.price - a.price);
      }
      setProducts(items);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchSuggestions();
    }
  }, [user]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.id === productId ? { ...item, quantity } : item));
  };

  const handleBuyNow = (product: Product) => {
    addToCart(product);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCheckoutSuccess = (paymentMethod: string) => {
    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const shippingFee = subtotal > 5000 ? 0 : 150;
    const total = subtotal + tax + shippingFee;

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      items: [...cart],
      subtotal,
      tax,
      shippingFee,
      total,
      status: 'Processing',
      paymentMethod,
      transactionId: 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase()
    };
    
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setIsOrdersOpen(true);
  };

  if (!user) {
    return <AuthPage onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      <Header
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        userName={user.name}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSupport={() => setIsChatOpen(true)}
        onOpenOrders={() => setIsOrdersOpen(true)}
        onOpenTeam={() => setIsTeamOpen(true)}
        onLogout={() => {
          setUser(null);
          setCart([]);
          setOrders([]);
        }}
      />

      {/* Hero Section */}
      <div className="bg-stone-900 text-white py-20 px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-5xl md:text-7xl font-serif italic mb-6 tracking-tight">Curated for You.</h2>
        <p className="max-w-2xl mx-auto text-stone-400 text-lg md:text-xl font-light">
          Discover your next signature look with our AI-powered stylist. Tailored to your preferences, weather, and occasion.
        </p>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <div className="w-full lg:w-80 shrink-0">
            <FilterPanel
              preferences={preferences}
              onChange={setPreferences}
              onApply={fetchSuggestions}
              isLoading={loading}
            />
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="mb-8 flex items-center justify-between">
              <h3 className="text-2xl font-serif">The Collection</h3>
              <span className="text-sm font-medium text-stone-500 uppercase tracking-widest">{products.length} Items</span>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center h-96 text-stone-400">
                <Loader2 className="w-10 h-10 animate-spin mb-6 text-stone-900" />
                <p className="font-serif text-xl italic text-stone-600">Curating your perfect outfits...</p>
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
                {products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => addToCart(product)}
                    onBuyNow={() => handleBuyNow(product)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-96 text-stone-400">
                <p className="font-serif text-xl italic text-stone-600">No suggestions found. Try adjusting your preferences.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-stone-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-serif italic mb-4">VogueAI.</h2>
          <p className="text-sm text-stone-500 uppercase tracking-widest mb-4">© 2026 VogueAI Fashion. All rights reserved.</p>
          <button 
            onClick={() => setIsTeamOpen(true)}
            className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
          >
            Meet Our Support Team
          </button>
        </div>
      </footer>

      {isCartOpen && (
        <CartModal
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={updateQuantity}
          onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />
      )}

      {isCheckoutOpen && (
        <CheckoutModal
          cart={cart}
          onClose={() => setIsCheckoutOpen(false)}
          onSuccess={handleCheckoutSuccess}
        />
      )}

      {isOrdersOpen && (
        <OrdersModal
          orders={orders}
          onClose={() => setIsOrdersOpen(false)}
        />
      )}

      {isTeamOpen && (
        <SupportTeamModal
          onClose={() => setIsTeamOpen(false)}
          onOpenChat={() => setIsChatOpen(true)}
        />
      )}

      <SupportChatbox
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onOpen={() => setIsChatOpen(true)}
      />
    </div>
  );
}
