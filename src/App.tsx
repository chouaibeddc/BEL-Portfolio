import { ThemeProvider } from "styled-components";
import { theme } from "./assets/style/theme/theme";
import { GlobalStyle } from "./assets/style/globalStyle";
import Header from "./componets/Header";
import Footer from "./componets/Footer";
import Home from "./pages/Home";
import Project from "./pages/Project";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <>
        <Header />
        <Home />
        <Footer />
      </>
    </ThemeProvider>
  );
}
