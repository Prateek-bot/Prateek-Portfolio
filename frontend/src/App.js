import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ProductPage from "./pages/ProductPage";
import AboutPage from "./pages/AboutPage";
import DashboardEnhanced from "./pages/DashboardEnhanced";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import "@/App.css";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/simulator" element={<DashboardEnhanced />} />
          <Route path="/demo" element={<DashboardEnhanced />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
