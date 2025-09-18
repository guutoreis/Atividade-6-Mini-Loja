import styled from "styled-components";
import { useCart } from "../../../CartContext";

// Componentes estilizados
const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${(props) => props.theme.spacing.md}
    ${(props) => props.theme.spacing.xl};
  background-color: ${(props) => props.theme.colors.surface};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Logo = styled.div`
  font-weight: bold;
  font-size: 1.5rem;
  color: ${(props) => props.theme.colors.primary};
`;

const Actions = styled.div`
  display: flex;
  gap: ${(props) => props.theme.spacing.md};
  align-items: center;
`;

const ThemeToggle = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  padding: ${(props) => props.theme.spacing.sm};
  border-radius: 50%;
  transition: ${(props) => props.theme.transitions.default};

  &:hover {
    background-color: ${(props) => props.theme.colors.border};
  }
`;

const CartButton = styled.button`
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  padding: ${(props) => props.theme.spacing.sm};
`;

const CartBadge = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

function Navbar() {
  const { cartCount, tema, toggleTema } = useCart();

  return (
    <Nav>
      <Logo>🎮 Smite Shop - Warrions Skins</Logo>

      <Actions>
        <ThemeToggle title="Alternar tema" onClick={toggleTema}>
          {tema === "light" ? "🌙" : "☀️"}
        </ThemeToggle>

        <CartButton title="Carrinho de compras">
          🛒
          <CartBadge>{cartCount}</CartBadge>
        </CartButton>
      </Actions>
    </Nav>
  );
}

export default Navbar;
