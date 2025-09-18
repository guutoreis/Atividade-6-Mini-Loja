// 04-styled-components/index.js
import { ThemeProvider } from 'styled-components';
import { useCart } from '../CartContext';
import { lightTheme, darkTheme } from './styles/Theme';
import GlobalStyles from './styles/GlobalStyles';
import { Home } from './pages';

function StyledComponentsApp() {
  const { tema } = useCart();

  return (
    <ThemeProvider theme={tema === 'light' ? lightTheme : darkTheme}>
      <GlobalStyles />
      <Home />
    </ThemeProvider>
  );
}

export default StyledComponentsApp;
