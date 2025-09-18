import styled, { css } from "styled-components";

// Estilos base do botão
const ButtonBase = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid transparent;
  border-radius: ${(props) => props.theme.borderRadius.sm};
  font-weight: 600;
  cursor: pointer;
  transition: ${(props) => props.theme.transitions.default};
  text-decoration: none;

  // Tamanhos
  ${(props) =>
    props.size === "small" &&
    css`
      padding: 6px 12px;
      font-size: 14px;
      height: 32px;
    `}

  ${(props) =>
    props.size === "medium" &&
    css`
      padding: 10px 16px;
      font-size: 16px;
      height: 40px;
    `}
  
  ${(props) =>
    props.size === "large" &&
    css`
      padding: 12px 20px;
      font-size: 18px;
      height: 48px;
    `}
  
  // Estados
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.colors.primary};
    outline-offset: 2px;
  }
`;

// Variante Solid
const SolidButton = styled(ButtonBase)`
  background-color: ${(props) => props.theme.colors.primary};
  color: white;
  border-color: ${(props) => props.theme.colors.primary};

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme.colors.primary}CC;
    transform: translateY(-1px);
  }
`;

// Variante Outline
const OutlineButton = styled(ButtonBase)`
  background-color: transparent;
  color: ${(props) => props.theme.colors.primary};
  border-color: ${(props) => props.theme.colors.primary};

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme.colors.primary};
    color: white;
    transform: translateY(-1px);
  }
`;

// Variante Ghost
const GhostButton = styled(ButtonBase)`
  background-color: transparent;
  color: ${(props) => props.theme.colors.primary};
  border-color: transparent;

  &:hover:not(:disabled) {
    background-color: ${(props) => props.theme.colors.primary}1A;
    transform: translateY(-1px);
  }
`;

function Button({ children, variant = "solid", size = "medium", ...props }) {
  let StyledButton;

  switch (variant) {
    case "outline":
      StyledButton = OutlineButton;
      break;
    case "ghost":
      StyledButton = GhostButton;
      break;
    default:
      StyledButton = SolidButton;
  }

  return (
    <StyledButton size={size} {...props}>
      {children}
    </StyledButton>
  );
}

export default Button;
