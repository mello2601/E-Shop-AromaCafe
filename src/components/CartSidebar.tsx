// src/components/CartSidebar.tsx
import { X, Plus, Minus, Trash2, Coffee } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setIsCheckingOut(true);

    // Simula processamento de pagamento
    setTimeout(() => {
      alert(`🎉 Pedido realizado com sucesso!\n\nTotal: R$ ${getTotalPrice().toFixed(2)}\n\nObrigado por escolher o Aroma Café! ☕\n\nSeu pedido está sendo preparado com carinho.`);
      
      clearCart();
      onClose();
      setIsCheckingOut(false);
    }, 1500);
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] flex flex-col">
        
        {/* Header do Carrinho */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-3">
            <Coffee className="w-7 h-7 text-emerald-600" />
            <h2 className="text-2xl font-semibold text-coffee">Seu Carrinho</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-beige rounded-xl transition-colors"
          >
            <X className="w-6 h-6 text-coffee" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-24 h-24 bg-beige rounded-full flex items-center justify-center mb-6 text-5xl">
              🛍️
            </div>
            <h3 className="text-2xl font-medium text-coffee mb-2">Carrinho vazio</h3>
            <p className="text-coffee/60 max-w-[240px]">Adicione alguns produtos deliciosos para continuar</p>
          </div>
        ) : (
          <>
            {/* Lista de Itens */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 bg-beige/70 p-4 rounded-2xl">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-xl flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-coffee leading-tight line-clamp-2">{item.name}</h4>
                    <p className="text-sm text-coffee/70 mt-1">R$ {item.price.toFixed(2)}</p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-1 bg-white rounded-xl px-2 py-1">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-beige rounded-lg transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-semibold px-3">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center hover:bg-beige rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-600 p-2 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer - Total + Finalizar */}
            <div className="border-t p-6 space-y-4 bg-white">
              <div className="flex justify-between items-center text-lg">
                <span className="font-medium text-coffee">Total do pedido</span>
                <span className="font-semibold text-coffee">R$ {getTotalPrice().toFixed(2)}</span>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 active:bg-emerald-800 text-white py-4 rounded-2xl font-medium text-lg transition-all flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <>Processando pedido...</>
                ) : (
                  <>Finalizar Compra</>
                )}
              </button>

              <button 
                onClick={clearCart}
                className="w-full text-coffee/60 hover:text-red-500 py-2 text-sm transition-colors"
              >
                Esvaziar carrinho
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}