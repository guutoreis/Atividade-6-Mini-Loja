import { useCart } from '../../CartContext';
import Button from "./Button";

function ProductCard({ produto }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(produto);
    alert(`✅ ${produto.titulo} adicionado ao carrinho!`);
  };

  return (
    <div
      className="border border-gray-200 rounded-lg shadow-sm overflow-hidden
                 bg-white dark:bg-gray-800 dark:border-gray-700
                 transition hover:shadow-md focus-within:shadow-md
                 flex flex-col h-full"
    >
      
      <img
        src={produto.imagem}
        alt={produto.titulo}
        loading="lazy"
        className="w-full object-cover"
      />

      
      <div className="p-4 flex flex-col justify-between flex-1 gap-2">
        <div>
          
          <h2
            className="text-lg font-semibold text-gray-800 dark:text-gray-100
                       line-clamp-2"
          >
            {produto.titulo}
          </h2>

          
          <span className="text-blue-600 dark:text-blue-400 font-bold text-lg">
            R$ {produto.preco.toFixed(2)}
          </span>

          
          <span className="text-yellow-500">
            {"★".repeat(Math.floor(produto.rating))}
          </span>

          
          <span className={`inline-block px-2 py-1 text-xs rounded mt-1 ${
            produto.tag === "Novo" 
              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" 
              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
          }`}>
            {produto.tag}
          </span>
        </div>

        
        <Button variant="solid" size="medium" onClick={handleAddToCart}>
          Adicionar ao Carrinho
        </Button>
      </div>
    </div>
  );
}

export default ProductCard;
