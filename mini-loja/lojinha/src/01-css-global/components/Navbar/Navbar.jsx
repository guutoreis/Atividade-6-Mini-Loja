import { useCart } from "../../../CartContext";

export default function Navbar() {
  const { cartCount, tema, toggleTema } = useCart();

  return (
    <nav className="navbar" aria-label="Navegação principal">
      <div className="logo">
        <span role="img" aria-label="Loja Smite 2">
          🎮
        </span>{" "}
        Smite Shop - Hunters Skins
      </div>

      <div className="actions">
        <button
          className="theme-toggle"
          onClick={toggleTema}
          aria-label={`Alternar para tema ${
            tema === "light" ? "escuro" : "claro"
          }`}
          title={`Mudar para tema ${tema === "light" ? "escuro" : "claro"}`}
        >
          {tema === "light" ? "🌙" : "☀️"}
        </button>

        <button
          className="cart-button"
          aria-label={`Carrinho de compras com ${cartCount} itens`}
          title="Ver carrinho de compras"
        >
          <span role="img" aria-label="Carrinho">
            🛒
          </span>
          <span className="cart-badge" aria-live="polite">
            {cartCount}
          </span>
        </button>
      </div>
    </nav>
  );
}
