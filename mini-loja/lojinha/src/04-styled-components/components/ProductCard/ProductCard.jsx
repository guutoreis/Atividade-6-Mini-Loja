import styled from "styled-components";
import { useCart } from "../../../CartContext";
import Button from "../Button";

// Componentes estilizados
const Card = styled.div`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.md};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${(props) => props.theme.shadows.md};
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 350px;
  overflow: hidden;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Tag = styled.span`
  position: absolute;
  top: ${(props) => props.theme.spacing.sm};
  left: ${(props) => props.theme.spacing.sm};
  padding: ${(props) => props.theme.spacing.xs}
    ${(props) => props.theme.spacing.sm};
  border-radius: ${(props) => props.theme.borderRadius.sm};
  font-size: 12px;
  font-weight: bold;
  color: white;

  ${(props) =>
    props.variant === "novo" &&
    `
    background: ${props.theme.colors.success};
  `}

  ${(props) =>
    props.variant === "promo" &&
    `
    background: ${props.theme.colors.warning};
  `}
  
  ${(props) =>
    props.variant === "popular" &&
    `
    background: ${props.theme.colors.primary};
  `}
  
  ${(props) =>
    props.variant === "melhor" &&
    `
    background: ${props.theme.colors.error};
  `}
`;

const Info = styled.div`
  padding: ${(props) => props.theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: ${(props) => props.theme.spacing.sm};
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: bold;
  line-height: 1.2;
  height: 2.4em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  color: ${(props) => props.theme.colors.text};
`;

const Price = styled.p`
  color: ${(props) => props.theme.colors.text};
  font-weight: bold;
  font-size: 18px;
`;

const Rating = styled.p`
  color: #ff9900;
`;

function ProductCard({ produto }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(produto);
    alert(`✅ ${produto.titulo} adicionado ao carrinho!`);
  };

  const { titulo, preco, rating, tag, imagem } = produto;

  const getTagVariant = (tag) => {
    switch (tag.toLowerCase()) {
      case "novo":
        return "novo";
      case "promo":
        return "promo";
      case "popular":
        return "popular";
      case "melhor valor":
        return "melhor";
      case "econômico":
        return "promo";
      case "oferta":
        return "promo";
      case "ultimate":
        return "novo";
      default:
        return "novo";
    }
  };

  return (
    <Card>
      <ImageContainer>
        <ProductImage src={imagem} alt={titulo} />
        <Tag variant={getTagVariant(tag)}>{tag}</Tag>
      </ImageContainer>

      <Info>
        <Title>{titulo}</Title>
        <Price>R$ {preco.toFixed(2)}</Price>
        <Rating>{"★".repeat(Math.floor(rating))}</Rating>

        <Button variant="outline" size="small" onClick={handleAddToCart}>
          Adicionar ao Carrinho
        </Button>
      </Info>
    </Card>
  );
}

export default ProductCard;
