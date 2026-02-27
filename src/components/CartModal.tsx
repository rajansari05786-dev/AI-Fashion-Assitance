import React from 'react';
import { CartItem } from '../types';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

interface Props {
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onCheckout: () => void;
}

export function CartModal({ cart, onClose, onUpdateQuantity, onCheckout }: Props) {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end">
      <div className="bg-[#fcfcfc] w-full max-w-md h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-8 border-b border-stone-200 flex justify-between items-center bg-white">
          <h2 className="text-2xl font-serif italic flex items-center gap-3">
            <ShoppingBag className="w-5 h-5" />
            Your Bag
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-400 hover:text-stone-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-stone-400 space-y-6">
              <ShoppingBag className="w-16 h-16 opacity-20" />
              <p className="font-serif italic text-xl">Your bag is empty</p>
            </div>
          ) : (
            <div className="space-y-8">
              {cart.map(item => (
                <div key={item.id} className="flex gap-6">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    className="w-24 h-32 object-cover bg-stone-100" 
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = `https://image.pollinations.ai/prompt/${encodeURIComponent((item.imageSearchKeyword || 'clothing') + ' fashion photography')}?width=600&height=800&nologo=true&seed=${Math.floor(Math.random() * 1000)}`;
                    }}
                  />
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <h3 className="font-serif text-lg text-stone-900 leading-tight mb-1">{item.name}</h3>
                      <p className="text-stone-500 font-medium">₹{item.price.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-stone-200">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-stone-100 transition-colors text-stone-500"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-stone-100 transition-colors text-stone-500"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-8 border-t border-stone-200 bg-white">
            <div className="flex justify-between items-center mb-6">
              <span className="text-stone-500 font-medium uppercase tracking-widest text-sm">Total</span>
              <span className="text-2xl font-serif">₹{total.toLocaleString('en-IN')}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-stone-900 hover:bg-black text-white py-4 font-bold uppercase tracking-widest text-sm transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
