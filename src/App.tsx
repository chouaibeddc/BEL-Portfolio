import { ThemeProvider } from "styled-components";
import { theme } from "./assets/style/theme/theme";
import { GlobalStyle } from "./assets/style/globalStyle";
import Header from "./componets/Header";
import Footer from "./componets/Footer";
import Home from "./pages/Home";
import Project from "./pages/Project";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <>
        <Header />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/project/:id" element={<Project />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
        <Footer />
      </>
    </ThemeProvider>
  );
}
