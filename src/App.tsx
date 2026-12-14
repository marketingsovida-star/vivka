import PharmaWhatsAppRedirect from "@/components/PharmaWhatsAppRedirect";
import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { HomePage } from "@/pages/home";
import { ControlPage } from "@/pages/control";
import { NightPage } from "@/pages/night";
import { EnergyBoostPage } from "@/pages/energy-boost";
import { SacPage } from "@/pages/sac";
import { LojaPage } from "@/pages/loja";
import { PharmaPage } from "@/pages/pharma";
import { AdminLoginPage } from "@/pages/admin/login";
import { AdminQuizPage } from "@/pages/admin/quiz";
import { AdminPedidosPage } from "@/pages/admin/pedidos";

/* Rola para o topo ao trocar de rota; respeita âncoras (#produtos, #faq...). */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);
  return null;
}

function EnergyRedirect(){const {search,hash}=useLocation();return <Navigate replace to={{pathname:"/energy-boost",search,hash}}/>}
export function App() {
  // basename segue a base do Vite ("/vivka/" no GitHub Pages, "/" em domínio próprio)
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/control" element={<ControlPage />} />
        <Route path="/night" element={<NightPage />} />
        <Route path="/energy" element={<EnergyRedirect />} />
        <Route path="/energy-boost" element={<EnergyBoostPage />} />
        <Route path="/sac" element={<SacPage />} />
        <Route path="/loja" element={<LojaPage />} />
        <Route path="/whatsapp" element={<PharmaWhatsAppRedirect />} />
          <Route path="/pharma" element={<PharmaPage />} />
        <Route path="/admin" element={<Navigate to="/admin/quiz" replace />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/quiz" element={<AdminQuizPage />} />
        <Route path="/admin/pharma-pedidos" element={<AdminPedidosPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
