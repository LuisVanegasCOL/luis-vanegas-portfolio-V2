import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { useAnalytics } from "./hooks/use-analytics";
import { useServiceWorker } from "./hooks/use-service-worker";
import ErrorBoundary from "./components/ErrorBoundary";
import CookieBanner from "./components/CookieBanner";
import WhatsAppButton from "./components/WhatsAppButton";

const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

// Captura errores globales y los muestra en pantalla si React falla
if (typeof window !== "undefined") {
  window.addEventListener("error", (e) => {
    const root = document.getElementById("root");
    if (root && !root.innerHTML.trim()) {
      root.innerHTML = `
        <div style="padding:2rem;font-family:sans-serif;text-align:center;color:#dc2626;">
          <h2>Error cargando el portafolio</h2>
          <p>${e.message || "Error desconocido"}</p>
          <button onclick="location.reload()" style="padding:.5rem 1rem;background:#2563eb;color:#fff;border:none;border-radius:.5rem;cursor:pointer;">
            Recargar página
          </button>
        </div>`;
    }
    console.error("Global error:", e.message, e.filename, e.lineno);
  });
  window.addEventListener("unhandledrejection", (e) => {
    const root = document.getElementById("root");
    if (root && !root.innerHTML.trim()) {
      root.innerHTML = `
        <div style="padding:2rem;font-family:sans-serif;text-align:center;color:#dc2626;">
          <h2>Error cargando el portafolio</h2>
          <p>${String(e.reason || "Error desconocido")}</p>
          <button onclick="location.reload()" style="padding:.5rem 1rem;background:#2563eb;color:#fff;border:none;border-radius:.5rem;cursor:pointer;">
            Recargar página
          </button>
        </div>`;
    }
    console.error("Unhandled rejection:", e.reason);
  });
}

const App = () => {
  useAnalytics();
  // useServiceWorker(); // Desactivado temporalmente para evitar cache roto

  return (
    <ErrorBoundary fallback={
      <div className="min-h-screen flex items-center justify-center p-4 bg-white dark:bg-slate-950">
        <div className="max-w-md text-center">
          <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400">
            <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <h3 className="text-lg font-bold">Error cargando el portafolio</h3>
            <p className="text-sm opacity-80">Ha ocurrido un error inesperado al renderizar la página.</p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded font-medium transition-colors"
          >
            Recargar página
          </button>
        </div>
      </div>
    }>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <LanguageProvider>
            <TooltipProvider>
              <Sonner />
              <CookieBanner />
              <WhatsAppButton />
              <BrowserRouter>
                <Suspense fallback={
                  <div className="min-h-screen flex flex-col space-y-4 p-4">
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-32 w-full" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <Skeleton className="h-64 w-full" />
                      <Skeleton className="h-64 w-full" />
                      <Skeleton className="h-64 w-full" />
                    </div>
                  </div>
                }>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </TooltipProvider>
          </LanguageProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;
