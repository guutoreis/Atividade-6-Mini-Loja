import { useCart } from '../../CartContext';

function Navbar() {
  const { cartCount, tema, toggleTema } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-white dark:bg-gray-800 border-b dark:border-gray-700 flex items-center justify-between px-4 shadow-sm z-10">
      <span className="font-bold text-xl text-blue-600 dark:text-blue-400">🎮 Smite Shop - Assassins skins </span>

      <div className="flex items-center gap-4">
        
        <button
          onClick={toggleTema}
          className="p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          title="Alternar tema"
        >
          {tema === 'dark' ? '☀️' : '🌙'}
        </button>

       
        <div className="relative">
          <button 
            className="p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title="Carrinho de compras"
          >
            <span className="text-2xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;