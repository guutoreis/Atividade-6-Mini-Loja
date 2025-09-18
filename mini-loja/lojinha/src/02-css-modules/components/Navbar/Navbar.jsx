import { useCart } from "../../../CartContext";

import styles from "./Navbar.module.css";

function Navbar() {
  const { cartCount, tema, toggleTema } = useCart();

  return (
    <nav className={styles.navbar} aria-label="Navegação principal">
      <div className={styles.logo}>
        <span role="img" aria-label="Loja Smite 2">
          🎮
        </span>{" "}
        Smite Shop - Guardians Skins
      </div>

      <div className={styles.actions}>
        <button
          className={styles.themeToggle}
          onClick={toggleTema}
          aria-label={`Alternar para tema ${
            tema === "light" ? "escuro" : "claro"
          }`}
          title={`Mudar para tema ${tema === "light" ? "escuro" : "claro"}`}
        >
          {tema === "light" ? "🌙" : "☀️"}
        </button>

        <button
          className={styles.cartButton}
          aria-label={`Carrinho de compras com ${cartCount} itens`}
          title="Ver carrinho de compras"
        >
          <span role="img" aria-label="Carrinho">
            🛒
          </span>

          <span className={styles.cartBadge} aria-live="polite">
            {cartCount}
          </span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
