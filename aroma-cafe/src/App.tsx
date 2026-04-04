// src/App.tsx
import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import { CartProvider } from './context/CartContext';
import type { Product } from './types';
import './index.css';

const productsData: Product[] = [
  {
    id: 1,
    name: "Espresso Clássico",
    price: 9.90,
    description: "Café intenso e encorpado, perfeito para começar o dia com energia.",
    image: "https://images.pexels.com/photos/4862100/pexels-photo-4862100.jpeg",
    category: "Hot Coffees",
    ingredients: "Café 100% arábica"
  },
  {
    id: 2,
    name: "Cappuccino Cremoso",
    price: 14.90,
    description: "Espresso com leite vaporizado e espuma aveludada de leite.",
    image: "https://images.pexels.com/photos/18163776/pexels-photo-18163776.jpeg",
    category: "Hot Coffees",
    ingredients: "Café, leite integral, espuma"
  },
  {
    id: 3,
    name: "Croissant de Manteiga",
    price: 8.50,
    description: "Folhado crocante recheado com manteiga francesa de alta qualidade.",
    image: "https://images.pexels.com/photos/30575308/pexels-photo-30575308.jpeg",
    category: "Pastries"
  },
  {
    id: 4,
    name: "Iced Latte Baunilha",
    price: 16.90,
    description: "Café gelado com leite e um toque suave de baunilha madagascar.",
    image: "https://images.pexels.com/photos/15023134/pexels-photo-15023134.jpeg",
    category: "Cold Drinks",
    ingredients: "Café, leite, xarope de baunilha"
  },
  {
    id: 5,
    name: "Flat White",
    price: 13.50,
    description: "Espresso com leite vaporizado em textura aveludada.",
    image: "https://images.pexels.com/photos/31570984/pexels-photo-31570984.jpeg",
    category: "Hot Coffees"
  },
  {
    id: 6,
    name: "Muffin de Blueberry",
    price: 7.90,
    description: "Muffin fofinho com pedaços generosos de blueberry fresca.",
    image: "https://images.pexels.com/photos/30803569/pexels-photo-30803569.jpeg",
    category: "Pastries"
  },
  {
    id: 7,
    name: "Matcha Latte",
    price: 15.90,
    description: "Chá verde matcha premium com leite cremoso.",
    image: "https://images.pexels.com/photos/32695045/pexels-photo-32695045.jpeg",
    category: "Cold Drinks"
  },
  {
    id: 8,
    name: "Cookie de Chocolate",
    price: 6.90,
    description: "Cookie gigante com gotas de chocolate belga derretendo.",
    image: "https://images.pexels.com/photos/17741889/pexels-photo-17741889.jpeg",
    category: "Snacks"
  }
];

function App() {
  const [products] = useState<Product[]>(productsData);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(productsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filtro
  useEffect(() => {
    let result = products;

    if (searchTerm.trim()) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'Todos') {
      result = result.filter(product => product.category === selectedCategory);
    }

    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, products]);

  const categories = ['Todos', ...Array.from(new Set(products.map(p => p.category)))];

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-beige">
        <Header />

 {/* Hero Section - Vibe Café Aconchegante */}
<section className="relative h-screen flex items-center justify-center overflow-hidden">
  {/* Imagem de fundo aconchegante */}
  <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/5812847/pexels-photo-5812847.jpeg')] bg-cover bg-center">
    <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/75"></div>
  </div>

  <div className="relative text-center px-6 max-w-4xl z-10">
    {/* Badge pequeno */}
    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-full mb-8 text-white/90 text-sm font-medium">
       Rua Quatro, 286 • Itaipu
    </div>

    {/* Título maior e mais acolhedor */}
    <h1 className="text-6xl md:text-7xl lg:text-[82px] font-semibold text-white tracking-tighter leading-none mb-6">
      Um refúgio<br />
      para o seu dia
    </h1>

    {/* Descrição */}
    <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed mb-12">
      Café especial, lanches artesanais e momentos de calma em cada xícara.
    </p>

    {/* Botões */}
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <button 
        onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
        className="bg-white text-coffee px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-beige transition-all active:scale-95 shadow-xl"
      >
        Explorar o Menu
      </button>

      <button 
        onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
        className="border-2 border-white/80 text-white hover:bg-white/10 px-9 py-4 rounded-2xl font-medium text-lg transition-all"
      >
        Sobre a Aroma
      </button>
    </div>
  </div>

  {/* Indicador de scroll */}
  <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/70 text-sm">
    <span>Desça para conhecer nosso menu</span>
    <div className="w-px h-10 bg-gradient-to-b from-transparent via-white/60 to-transparent mt-3"></div>
  </div>
</section>

               {/* Menu Section - Estilo Lista Vertical */}
        <section id="menu" className="max-w-4xl mx-auto px-6 py-20">
          <div className="mb-16 text-center">
            <h2 className="text-5xl font-semibold text-coffee tracking-tight">Nosso Menu</h2>
            <p className="text-coffee/70 mt-3 text-lg">Escolha com calma, saboreie com prazer</p>
          </div>

          {/* Busca */}
          <div className="max-w-md mx-auto mb-12">
            <input
              type="text"
              placeholder="Buscar no menu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white border border-coffee/10 rounded-2xl px-6 py-4 w-full focus:outline-none focus:border-emerald-500 text-base"
            />
          </div>

          {/* Produtos organizados por categoria */}
          {categories.filter(cat => cat !== 'Todos').map(category => {
            const categoryProducts = filteredProducts.filter(p => p.category === category);
            
            if (categoryProducts.length === 0) return null;

            return (
              <div key={category} className="mb-16">
                <h3 className="text-3xl font-semibold text-coffee mb-8 pl-2 border-l-4 border-emerald-600">
                  {category}
                </h3>
                
                <div className="space-y-1">
                  {categoryProducts.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              </div>
            );
          })}

          {filteredProducts.length === 0 && searchTerm && (
            <p className="text-center py-20 text-xl text-coffee/60">
              Nenhum produto encontrado para "{searchTerm}"
            </p>
          )}
        </section>
        {/* Seção Sobre - Versão Visualmente Rebuscada */}
        <section id="sobre" className="bg-white py-28">
          <div className="max-w-6xl mx-auto px-6">
            
            {/* Cabeçalho */}
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-3 bg-beige px-6 py-2 rounded-full mb-6">
                <div className="w-3 h-3 bg-emerald-600 rounded-full animate-pulse"></div>
                <span className="uppercase tracking-[3px] text-sm font-medium text-coffee">Desde 2025</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-semibold text-coffee tracking-tighter mb-4">
                Nossa história
              </h2>
              <p className="text-xl text-coffee/70 max-w-2xl mx-auto">
                Um cantinho pensado para quem busca mais do que um café — busca um momento.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-16 items-center">
              
              {/* Imagem Principal - Lado Esquerdo */}
              <div className="lg:col-span-7">
                <div className="relative">
                  <img 
                    src="https://images.pexels.com/photos/27860686/pexels-photo-27860686.jpeg" 
                    alt="Interior da Aroma Café"
                    className="rounded-3xl shadow-2xl w-full aspect-video object-cover"
                  />
                  {/* Overlay decorativo */}
                  <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-xl max-w-[280px] hidden xl:block">
                    <p className="text-coffee font-medium text-lg leading-tight">
                      "Aqui o tempo parece passar mais devagar."
                    </p>
                    <p className="text-sm text-coffee/60 mt-3">- Maria Clara, cliente desde o primeiro mês</p>
                  </div>
                </div>
              </div>

              {/* Conteúdo - Lado Direito */}
              <div className="lg:col-span-5 space-y-10">
                
                <div className="space-y-8">
                  <p className="text-[17px] leading-relaxed text-coffee/80">
                    A Aroma nasceu do desejo de criar um espaço onde as pessoas pudessem 
                    realmente <span className="font-medium text-coffee">desacelerar</span>. 
                    Um lugar onde o aroma do café se mistura com boas conversas e momentos de tranquilidade.
                  </p>

                  <p className="text-[17px] leading-relaxed text-coffee/80">
                    Selecionamos grãos de pequenos produtores brasileiros com muito carinho 
                    e preparamos cada bebida com atenção aos detalhes. Nossos lanches são feitos 
                    diariamente aqui na casa, com ingredientes frescos e de qualidade.
                  </p>
                </div>

                {/* Valores com ícones visuais */}
                <div>
                  <h3 className="text-coffee font-semibold text-xl mb-6">O que nos move</h3>
                  <div className="grid grid-cols-1 gap-8">
                    
                    <div className="flex gap-5">
                      <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl">
                        🌱
                      </div>
                      <div>
                        <p className="font-medium text-coffee">Origem consciente</p>
                        <p className="text-coffee/70 text-[15px]">Grãos de produtores brasileiros que respeitamos e valorizamos.</p>
                      </div>
                    </div>

                    <div className="flex gap-5">
                      <div className="w-12 h-12 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl">
                        👩‍🍳
                      </div>
                      <div>
                        <p className="font-medium text-coffee">Feito com as mãos</p>
                        <p className="text-coffee/70 text-[15px]">Cada bebida e lanche é preparado com carinho na nossa cozinha.</p>
                      </div>
                    </div>

                    <div className="flex gap-5">
                      <div className="w-12 h-12 bg-rose-100 text-rose-700 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl">
                        ❤️
                      </div>
                      <div>
                        <p className="font-medium text-coffee">Um refúgio urbano</p>
                        <p className="text-coffee/70 text-[15px]">Um espaço para respirar, conversar ou simplesmente estar presente.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Frase final */}
                <div className="pt-8 border-t border-coffee/10">
                  <p className="italic text-coffee/80 text-lg leading-relaxed">
                    "Não vendemos apenas café.<br />
                    Criamos momentos que ficam na memória."
                  </p>
                  <p className="text-sm text-coffee/60 mt-4">— Equipe Aroma</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ProductModal 
          product={selectedProduct} 
          isOpen={isModalOpen} 
          onClose={closeModal} 
        />
      </div>
    </CartProvider>
  );
}

export default App;