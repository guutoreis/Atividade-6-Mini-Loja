import { useState } from "react";

// Import das páginas
import GlobalHome from "./01-css-global/pages/Home";
import ModulesHome from "./02-css-modules/pages/Home";
import TailwindHome from "./03-tailwind/pages/Home";
import StyledHome from "./04-styled-components/pages/Home";

// Import das Navbars
import GlobalNavbar from "./01-css-global/components/Navbar/Navbar";
import ModulesNavbar from "./02-css-modules/components/Navbar/Navbar";
import TailwindNavbar from "./03-tailwind/components/Navbar";
import StyledNavbar from "./04-styled-components/components/Navbar/Navbar";

// Styled-components
import { ThemeProvider } from "styled-components";
import { useCart } from "./CartContext.jsx";
import { lightTheme, darkTheme } from "./04-styled-components/styles/Theme";
import GlobalStyles from "./04-styled-components/styles/GlobalStyles";

function App() {
  const [versaoAtual, setVersaoAtual] = useState("css-global");
  const { tema } = useCart();

  const renderizarNavbar = () => {
    switch (versaoAtual) {
      case "css-global":
        return <GlobalNavbar />;
      case "css-modules":
        return <ModulesNavbar />;
      case "tailwind":
        return <TailwindNavbar />;
      case "styled-components":
        return (
          <ThemeProvider theme={tema === "light" ? lightTheme : darkTheme}>
            <GlobalStyles />
            <StyledNavbar />
          </ThemeProvider>
        );
      default:
        return <GlobalNavbar />;
    }
  };

  const renderizarVersao = () => {
    switch (versaoAtual) {
      case "css-global":
        return <GlobalHome />;
      case "css-modules":
        return <ModulesHome />;
      case "tailwind":
        return <TailwindHome />;
      case "styled-components":
        return (
          <ThemeProvider theme={tema === "light" ? lightTheme : darkTheme}>
            <GlobalStyles />
            <StyledHome />
          </ThemeProvider>
        );
      default:
        return <GlobalHome />;
    }
  };

  return (
    <div>
      {renderizarNavbar()}

      <nav style={styles.navVersoes}>
        <h2 style={styles.titulo}>Selecione a Abordagem de Estilização</h2>
        <div style={styles.botoesContainer}>
          <button
            style={{
              ...styles.botao,
              ...(versaoAtual === "css-global" && styles.botaoAtivo),
            }}
            onClick={() => setVersaoAtual("css-global")}
          >
            CSS Global
          </button>
          <button
            style={{
              ...styles.botao,
              ...(versaoAtual === "css-modules" && styles.botaoAtivo),
            }}
            onClick={() => setVersaoAtual("css-modules")}
          >
            CSS Modules
          </button>
          <button
            style={{
              ...styles.botao,
              ...(versaoAtual === "tailwind" && styles.botaoAtivo),
            }}
            onClick={() => setVersaoAtual("tailwind")}
          >
            Tailwind CSS
          </button>
          <button
            style={{
              ...styles.botao,
              ...(versaoAtual === "styled-components" && styles.botaoAtivo),
            }}
            onClick={() => setVersaoAtual("styled-components")}
          >
            Styled Components
          </button>
        </div>
      </nav>

      {renderizarVersao()}
    </div>
  );
}

const styles = {
  navVersoes: {
    backgroundColor: "#f8f9fa",
    padding: "1rem 2rem",
    borderBottom: "1px solid #dee2e6",
    textAlign: "center",
    marginTop: "60px",
  },
  titulo: {
    margin: "0 0 1rem 0",
    color: "#212529",
    fontSize: "1.2rem",
  },
  botoesContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "1rem",
    flexWrap: "wrap",
  },
  botao: {
    padding: "0.5rem 1rem",
    border: "2px solid #007bff",
    backgroundColor: "white",
    color: "#007bff",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.2s ease",
  },
  botaoAtivo: {
    backgroundColor: "#007bff",
    color: "white",
  },
};

export default App;
