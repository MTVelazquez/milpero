import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ScrollToTop } from "./components/ScrollToTop";
import { AppLayout } from "./components/layout/AppLayout";
import { FloatingContactButton } from "./components/layout/FloatingContactButton";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";
import CampoAI from "./pages/CampoAI";
import Onboarding from "./pages/Onboarding";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import { GamificacionProvider } from "./contexts/GamificacionContext";
import Logros from "./pages/Logros";
import Leaderboard from "./pages/Leaderboard";
import Tienda from "./pages/Tienda";
import MiCampoHoy from "./pages/MiCampoHoy";
import Explorar from "./pages/Explorar";
import MisionesHub from "./pages/MisionesHub";
import PerfilHub from "./pages/PerfilHub";

const queryClient = new QueryClient();

function RouteTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ConditionalFloatingButton() {
  const location = useLocation();
  
  // No mostrar el botón en la página de contacto ni en Campo AI
  if (location.pathname === '/contact' || location.pathname === '/campo-ai') {
    return null;
  }
  
  return <FloatingContactButton />;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ScrollToTop />
          <ConditionalFloatingButton />
          <GamificacionProvider>
          <Routes>
            {/* Public pages */}
            <Route path="/" element={<Landing />} />
            <Route path="/about" element={<RouteTransition><About /></RouteTransition>} />
            <Route path="/pricing" element={<RouteTransition><Pricing /></RouteTransition>} />
            <Route path="/precios" element={<RouteTransition><Pricing /></RouteTransition>} />
            <Route path="/contact" element={<RouteTransition><Contact /></RouteTransition>} />
            <Route path="/privacy" element={<RouteTransition><Privacy /></RouteTransition>} />
            <Route path="/auth" element={<RouteTransition><Auth /></RouteTransition>} />

            {/* Protected pages (outside AppLayout) */}
            <Route path="/onboarding" element={<ProtectedRoute><RouteTransition><Onboarding /></RouteTransition></ProtectedRoute>} />

            {/* Protected pages (inside AppLayout) */}
            <Route path="/mi-campo" element={<ProtectedRoute><AppLayout><RouteTransition><MiCampoHoy /></RouteTransition></AppLayout></ProtectedRoute>} />
            <Route path="/explorar" element={<ProtectedRoute><AppLayout><RouteTransition><Explorar /></RouteTransition></AppLayout></ProtectedRoute>} />
            <Route path="/misiones" element={<ProtectedRoute><AppLayout><RouteTransition><MisionesHub /></RouteTransition></AppLayout></ProtectedRoute>} />
            <Route path="/perfil" element={<ProtectedRoute><AppLayout><RouteTransition><PerfilHub /></RouteTransition></AppLayout></ProtectedRoute>} />
            <Route path="/campo-ai" element={<ProtectedRoute><AppLayout><RouteTransition><CampoAI /></RouteTransition></AppLayout></ProtectedRoute>} />
            <Route path="/alerts" element={<ProtectedRoute><AppLayout><RouteTransition><Alerts /></RouteTransition></AppLayout></ProtectedRoute>} />
            <Route path="/logros" element={<ProtectedRoute><AppLayout><RouteTransition><Logros /></RouteTransition></AppLayout></ProtectedRoute>} />
            <Route path="/leaderboard" element={<ProtectedRoute><AppLayout><RouteTransition><Leaderboard /></RouteTransition></AppLayout></ProtectedRoute>} />
            <Route path="/tienda" element={<ProtectedRoute><AppLayout><RouteTransition><Tienda /></RouteTransition></AppLayout></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><AppLayout><RouteTransition><Settings /></RouteTransition></AppLayout></ProtectedRoute>} />

            {/* Redirects from deprecated routes */}
            <Route path="/home" element={<ProtectedRoute><Navigate to="/mi-campo" replace /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><Navigate to="/mi-campo" replace /></ProtectedRoute>} />
            <Route path="/dashboard-legacy" element={<ProtectedRoute><Navigate to="/mi-campo" replace /></ProtectedRoute>} />
            <Route path="/dashboard/:vistaId" element={<ProtectedRoute><Navigate to="/mi-campo" replace /></ProtectedRoute>} />
            <Route path="/leafy" element={<Navigate to="/campo-ai" replace />} />
            <Route path="/plots" element={<ProtectedRoute><Navigate to="/mi-campo" replace /></ProtectedRoute>} />
            <Route path="/plots/:id" element={<ProtectedRoute><Navigate to="/mi-campo" replace /></ProtectedRoute>} />
            <Route path="/sensors" element={<Navigate to="/settings" replace />} />
            <Route path="/remote-sensing" element={<ProtectedRoute><Navigate to="/mi-campo" replace /></ProtectedRoute>} />
            <Route path="/automations" element={<ProtectedRoute><Navigate to="/mi-campo" replace /></ProtectedRoute>} />
            <Route path="/tasks" element={<ProtectedRoute><Navigate to="/misiones" replace /></ProtectedRoute>} />
            <Route path="/reports" element={<ProtectedRoute><Navigate to="/mi-campo" replace /></ProtectedRoute>} />
            <Route path="/finances" element={<ProtectedRoute><Navigate to="/settings" replace /></ProtectedRoute>} />
            <Route path="/decision-history" element={<ProtectedRoute><Navigate to="/perfil" replace /></ProtectedRoute>} />
            <Route path="/integrations" element={<ProtectedRoute><Navigate to="/settings" replace /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Navigate to="/perfil" replace /></ProtectedRoute>} />
            <Route path="/v/:shareToken" element={<Navigate to="/" replace />} />
            <Route path="/memoria/:shareToken" element={<Navigate to="/" replace />} />
            <Route path="/reporte/:shareToken" element={<Navigate to="/" replace />} />
            <Route path="/addons/*" element={<Navigate to="/tienda" replace />} />

            {/* 404 */}
            <Route path="*" element={<RouteTransition><NotFound /></RouteTransition>} />
          </Routes>
          </GamificacionProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
