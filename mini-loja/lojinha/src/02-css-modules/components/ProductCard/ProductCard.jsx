import { useCart } from "../../../CartContext";
import Button from "../Button/Button.jsx";
import styles from "./ProductCard.module.css";

function ProductCard({ produto }) {
  const { addToCart } = useCart();

  const { titulo, preco, rating, tag, imagem } = produto;

  const handleAddToCart = () => {
    addToCart(produto);
  };

  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={imagem} alt={titulo} loading="lazy" />

        <span className={tag === "Novo" ? styles.tagNovo : styles.tagPromo}>
          {tag}
        </span>
      </div>

      <div className={styles.info}>
        <h3 className={styles.title}>{titulo}</h3>
        <p className={styles.price}>R$ {preco.toFixed(2)}</p>
        <p className={styles.rating}>{"★".repeat(Math.floor(rating))}</p>

        <Button variant="outline" size="small" onClick={handleAddToCart}>
          Adicionar
        </Button>
      </div>
    </article>
  );
}

export default ProductCard;
