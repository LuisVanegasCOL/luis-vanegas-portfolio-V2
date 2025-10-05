
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Suspense, lazy } from "react";
import { Skeleton } from "@/components/ui/skeleton";

// Lazy loading de páginas
const Index = lazy(() => import("./pages/Index"));
// Eliminado: iframe de /informatico, se servirá por rewrite a app externa en Vercel
const NotFound = lazy(() => import("./pages/NotFound"));
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { useAnalytics } from "./hooks/use-analytics";
import { useServiceWorker } from "./hooks/use-service-worker";
import ErrorBoundary from "./components/ErrorBoundary";
import CookieBanner from "./components/CookieBanner";
import WhatsAppButton from "./components/WhatsAppButton";

const queryClient = new QueryClient();

const App = () => {
  // Inicializar Analytics y Service Worker
  useAnalytics();
  useServiceWorker();

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <LanguageProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <CookieBanner />
              <WhatsAppButton />
              <BrowserRouter>
                <RouteLogger />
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
                    {/* /informatico será manejado por Vercel (rewrite), no por el router */}
                    <Route path="/" element={<Index />} />
                    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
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

function RouteLogger() {
  const location = useLocation();
  console.log("[RouteLogger] path:", location.pathname, "search:", location.search, "hash:", location.hash);
  return null;
}

function StaticRedirect({ to }: { to: string }) {
  window.location.replace(to);
  return null;
}
