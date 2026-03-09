import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicePage from "./pages/ServicePage";
import SolutionPage from "./pages/SolutionPage";
import PortifolioPage from "./pages/PortifolioPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import PricingPage from "./pages/PricingPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ChatBotWidget from "./components/ChatBotWidget";
import ParticlesBackground from "./components/ParticlesBackground";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/service" element={<ServicePage />} />
          <Route path="/solution" element={<SolutionPage />} />
          <Route path="/portifolio" element={<PortifolioPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/pricing" element={<PricingPage />} />
        </Routes>
        <Footer />
        <ChatBotWidget />
        <Toaster position="top-right" />
      </BrowserRouter>
    </div>
  );
}




// export default function App() {
//   return (
//     <div className="p-10 bg-black h-screen flex items-center justify-center">
//       <h1 className="text-5xl font-extrabold text-cyan-400">
//         🚀 Tailwind is Working!
//       </h1>
//     </div>
//   );
// }



export default App;
