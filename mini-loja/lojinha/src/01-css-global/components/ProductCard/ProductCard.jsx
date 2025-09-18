import Button from "../Button/Button";

export default function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} loading="lazy" />
        {product.tag && (
          <span
            className={`tag tag-${product.tag
              .toLowerCase()
              .replace(/\s/g, "")}`}
          >
            {product.tag}
          </span>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">R$ {product.price.toFixed(2)}</p>
        <div className="product-rating">
          {"★".repeat(Math.floor(product.rating))}
        </div>
        <Button
          variant="outline"
          size="small"
          onClick={() => addToCart(product)}
        >
          Adicionar ao Carrinho
        </Button>
      </div>
    </div>
  );
}
