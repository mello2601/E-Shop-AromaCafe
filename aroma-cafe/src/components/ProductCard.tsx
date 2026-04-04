// src/components/ProductCard.tsx
import { ShoppingCart } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group flex gap-6 py-8 border-b border-coffee/10 last:border-b-0 hover:bg-beige/30 transition-colors px-4 rounded-2xl">
      
      {/* Imagem pequena à esquerda */}
      <div className="w-24 h-24 flex-shrink-0 overflow-hidden rounded-2xl shadow-sm">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
      </div>

      {/* Conteúdo principal */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <div className="uppercase text-xs tracking-widest text-emerald-700 font-medium">
              {product.category}
            </div>
            <h3 className="text-xl font-semibold text-coffee mt-1 leading-tight">
              {product.name}
            </h3>
          </div>
          
          <div className="text-right font-semibold text-coffee text-xl">
            R$ {product.price.toFixed(2)}
          </div>
        </div>

        <p className="text-coffee/70 mt-3 text-[15.5px] leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Botões */}
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => onViewDetails(product)}
            className="px-7 py-2.5 text-sm font-medium border border-coffee/30 rounded-2xl hover:border-coffee hover:bg-white transition-all"
          >
            Ver detalhes
          </button>
          
          <button
            onClick={() => addToCart(product)}
            className="px-7 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-2xl flex items-center gap-2 transition-all active:scale-95"
          >
            <ShoppingCart className="w-4 h-4" />
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}