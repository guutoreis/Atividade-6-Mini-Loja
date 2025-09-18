import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  /* ===== RESET BÁSICO ===== */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Arial', sans-serif;
    background-color: ${(props) => props.theme.colors.background};
    color: ${(props) => props.theme.colors.text};
    line-height: 1.5;
    transition: ${(props) => props.theme.transitions.default};
  }

  /* ===== GRID DE PRODUTOS ===== */
  .products-grid {
    display: grid;
    gap: ${(props) => props.theme.spacing.lg};
    padding: ${(props) => props.theme.spacing.lg};
    max-width: 1200px;
    margin: 0 auto;
  }

  /* ===== BREAKPOINTS RESPONSIVOS ===== */
  @media (max-width: 480px) {
    .products-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (min-width: 481px) and (max-width: 768px) {
    .products-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (min-width: 769px) and (max-width: 1024px) {
    .products-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (min-width: 1025px) {
    .products-grid {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  /* ===== ACESSIBILIDADE ===== */
  button:focus-visible {
    outline: 2px solid ${(props) => props.theme.colors.primary};
    outline-offset: 2px;
  }

  /* ===== UTILITÁRIOS ===== */
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`;

export default GlobalStyles;
