import React from 'react';
import { Product } from '../types';
import { ShoppingBag, CreditCard } from 'lucide-react';

interface Props {
  key?: React.Key;
  product: Product;
  onAddToCart: () => void;
  onBuyNow: () => void;
}

export function ProductCard({ product, onAddToCart, onBuyNow }: Props) {
  return (
    <div className="group flex flex-col bg-white rounded-none">
      <div className="relative aspect-[3/4] overflow-hidden bg-stone-100 mb-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.src = `https://image.pollinations.ai/prompt/${encodeURIComponent((product.imageSearchKeyword || 'clothing') + ' fashion photography')}?width=600&height=800&nologo=true&seed=${Math.floor(Math.random() * 1000)}`;
          }}
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
        
        {/* Quick action overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out flex gap-2 bg-gradient-to-t from-black/50 to-transparent">
          <button
            onClick={onAddToCart}
            className="flex-1 bg-white hover:bg-stone-100 text-stone-900 py-3 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            Add
          </button>
          <button
            onClick={onBuyNow}
            className="flex-1 bg-stone-900 hover:bg-black text-white py-3 text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
          >
            <CreditCard className="w-4 h-4" />
            Buy
          </button>
        </div>
      </div>
      
      <div className="flex flex-col flex-1 px-2">
        <div className="flex justify-between items-start mb-1 gap-4">
          <h3 className="font-serif text-lg text-stone-900 leading-snug">{product.name}</h3>
          <span className="font-medium text-stone-900 whitespace-nowrap">₹{product.price.toLocaleString('en-IN')}</span>
        </div>
        <p className="text-sm text-stone-500 line-clamp-2 mt-1 font-light leading-relaxed">{product.description}</p>
      </div>
    </div>
  );
}
