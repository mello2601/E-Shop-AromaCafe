// src/components/ProductModal.tsx
import { X, ShoppingCart, Plus, Minus } from 'lucide-react';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const { addToCart, cart, updateQuantity } = useCart();

  if (!product || !isOpen) return null;

  const cartItem = cart.find(item => item.id === product.id);
  const quantityInCart = cartItem?.quantity || 0;

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl">
        {/* Imagem */}
        <div className="relative h-80">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white p-3 rounded-full transition-all"
          >
            <X className="w-5 h-5 text-coffee" />
          </button>
        </div>

        <div className="p-8">
          <div className="uppercase text-xs tracking-widest text-primary-600 mb-2">
            {product.category}
          </div>
          
          <h2 className="text-3xl font-semibold text-coffee mb-3">{product.name}</h2>
          
          <p className="text-coffee/80 leading-relaxed mb-8">
            {product.description}
          </p>

          {product.ingredients && (
            <div className="mb-8">
              <p className="text-sm font-medium text-coffee/70 mb-2">Ingredientes:</p>
              <p className="text-coffee/80">{product.ingredients}</p>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-coffee/10 pt-6">
            <div>
              <p className="text-sm text-coffee/60">Preço</p>
              <p className="text-4xl font-semibold text-coffee">
                R$ {product.price.toFixed(2)}
              </p>
            </div>

            <div className="flex gap-4">
              {quantityInCart > 0 ? (
                <div className="flex items-center gap-4 bg-beige rounded-2xl px-4 py-2">
                  <button 
                    onClick={() => updateQuantity(product.id, quantityInCart - 1)}
                    className="w-9 h-9 flex items-center justify-center hover:bg-white rounded-xl transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-semibold text-lg w-6 text-center">{quantityInCart}</span>
                  <button 
                    onClick={() => updateQuantity(product.id, quantityInCart + 1)}
                    className="w-9 h-9 flex items-center justify-center hover:bg-white rounded-xl transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl font-medium transition-all active:scale-95"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Adicionar ao carrinho
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}