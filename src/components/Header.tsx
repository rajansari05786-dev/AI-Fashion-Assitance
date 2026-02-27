import React from 'react';
import { ShoppingBag, HeadphonesIcon, Package, Users, LogOut } from 'lucide-react';

interface Props {
  cartCount: number;
  userName: string;
  onOpenCart: () => void;
  onOpenSupport: () => void;
  onOpenOrders: () => void;
  onOpenTeam: () => void;
  onLogout: () => void;
}

export function Header({ cartCount, userName, onOpenCart, onOpenSupport, onOpenOrders, onOpenTeam, onLogout }: Props) {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-stone-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tighter text-stone-900 font-serif italic">VogueAI.</h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 text-sm font-medium text-stone-500 mr-4">
            <span>Welcome, <span className="text-stone-900">{userName}</span></span>
          </div>

          <button 
            onClick={onOpenTeam}
            className="text-stone-500 hover:text-stone-900 transition-colors flex items-center gap-2 text-sm font-medium uppercase tracking-widest"
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">Team</span>
          </button>

          <button 
            onClick={onOpenOrders}
            className="text-stone-500 hover:text-stone-900 transition-colors flex items-center gap-2 text-sm font-medium uppercase tracking-widest"
          >
            <Package className="w-4 h-4" />
            <span className="hidden sm:inline">Orders</span>
          </button>

          <button 
            onClick={onOpenSupport}
            className="text-stone-500 hover:text-stone-900 transition-colors flex items-center gap-2 text-sm font-medium uppercase tracking-widest"
          >
            <HeadphonesIcon className="w-4 h-4" />
            <span className="hidden sm:inline">Concierge</span>
          </button>
          
          <div className="w-px h-4 bg-stone-300"></div>

          <button 
            onClick={onOpenCart}
            className="relative text-stone-500 hover:text-stone-900 transition-colors flex items-center gap-2 text-sm font-medium uppercase tracking-widest"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-stone-900 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <button 
            onClick={onLogout}
            className="text-stone-500 hover:text-red-600 transition-colors flex items-center gap-2 text-sm font-medium uppercase tracking-widest ml-2"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
