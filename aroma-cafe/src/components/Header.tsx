// src/components/Header.tsx
import { ShoppingCart, Coffee } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';
import CartSidebar from './CartSidebar';

export default function Header() {
  const { getTotalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-coffee/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center">
              <Coffee className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight text-coffee">Aroma</h1>
              <p className="text-xs text-coffee/60 -mt-1">Café & Lanches</p>
            </div>
          </div>

          {/* Navegação - Letras maiores */}
          <nav className="hidden md:flex items-center gap-10 text-base font-medium text-coffee">
            <a href="#" className="hover:text-emerald-600 transition-colors">Início</a>
            <a href="#menu" className="hover:text-emerald-600 transition-colors">Menu</a>
            <a href="#sobre" className="hover:text-emerald-600 transition-colors">Sobre</a>
          </nav>

          {/* Botão do Carrinho */}
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-6 py-3 rounded-2xl hover:bg-beige transition-all group"
          >
            <ShoppingCart className="w-5 h-5 text-coffee group-hover:text-emerald-600 transition-colors" />
            <span className="font-medium text-sm text-coffee hidden sm:inline">Carrinho</span>
            
            {getTotalItems() > 0 && (
              <div className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {getTotalItems()}
              </div>
            )}
          </button>
        </div>
      </header>

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </>
  );
}