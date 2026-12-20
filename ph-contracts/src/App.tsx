import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import PageTechnologies from "./pages/PageTechnologies";
import PageOurMission from "./pages/PageOurMission";
import PageInvestors from "./pages/PageInvestors";
import PageCareers from "./pages/PageCareers";
import PagePress from "./pages/PagePress";
import PageTechnologyDetail from "./pages/PageTechnologyDetail";

const NAV_ITEMS = [
  { to: "/technologies", label: "Technologies" },
  { to: "/our-mission", label: "Our Mission" },
  { to: "/investors", label: "Investors" },
  { to: "/careers", label: "Careers" },
  { to: "/press", label: "Press" },
];

export default function App() {
  return (
    <div className="min-h-screen app-shell" data-kit="legal_corporate">
      <Navbar brandName="Helios Interplanetary Systems" navItems={NAV_ITEMS} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/technologies" element={<PageTechnologies />} />
        <Route path="/our-mission" element={<PageOurMission />} />
        <Route path="/investors" element={<PageInvestors />} />
        <Route path="/careers" element={<PageCareers />} />
        <Route path="/press" element={<PagePress />} />
        <Route path="/technology/:slug" element={<PageTechnologyDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer brandName="Helios Interplanetary Systems" navItems={NAV_ITEMS} />
    </div>
  );
}
