import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "@/hooks/use-translations";

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const { t } = useTranslations();

  useEffect(() => {
    // Verificar si el usuario ya ha dado consentimiento
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Mostrar banner después de 2 segundos
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAllCookies = () => {
    const consentData = {
      essential: true,
      analytics: true,
      marketing: false,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('cookie-consent', JSON.stringify(consentData));
    setShowBanner(false);
    
    // Activar Google Analytics
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted'
      });
    }
  };

  const acceptOnlyEssential = () => {
    const consentData = {
      essential: true,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('cookie-consent', JSON.stringify(consentData));
    setShowBanner(false);
    
    // Denegar Google Analytics
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied'
      });
    }
  };

  const customizeSettings = () => {
    setShowSettings(true);
  };

  const saveCustomSettings = (analytics: boolean) => {
    const consentData = {
      essential: true,
      analytics: analytics,
      marketing: false,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('cookie-consent', JSON.stringify(consentData));
    setShowBanner(false);
    setShowSettings(false);
    
    // Configurar Google Analytics según elección
    if (window.gtag) {
      window.gtag('consent', 'update', {
        analytics_storage: analytics ? 'granted' : 'denied'
      });
    }
  };

  if (!showBanner) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4"
      >
        <Card className="max-w-4xl mx-auto p-6 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-2xl">
          {!showSettings ? (
            <>
              <div className="flex items-start gap-4">
                <div className="text-2xl">🍪</div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    Uso de Cookies
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    Utilizamos cookies esenciales para el funcionamiento del sitio web y cookies de análisis 
                    para mejorar tu experiencia. Puedes aceptar todas, solo las esenciales, o personalizar tu elección.
                  </p>
                  
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      onClick={acceptAllCookies}
                      className="bg-purple-600 hover:bg-purple-700 text-white"
                    >
                      Aceptar todas
                    </Button>
                    <Button 
                      onClick={acceptOnlyEssential}
                      variant="outline"
                      className="border-slate-300 dark:border-slate-600"
                    >
                      Solo esenciales
                    </Button>
                    <Button 
                      onClick={customizeSettings}
                      variant="ghost"
                      className="text-purple-600 hover:text-purple-700"
                    >
                      Personalizar
                    </Button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <CookieSettings 
              onSave={saveCustomSettings} 
              onBack={() => setShowSettings(false)} 
            />
          )}
        </Card>
      </motion.div>
    </AnimatePresence>
  );
};

const CookieSettings = ({ onSave, onBack }: { onSave: (analytics: boolean) => void; onBack: () => void }) => {
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <button onClick={onBack} className="text-purple-600 hover:text-purple-700">
          ← Volver
        </button>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Configuración de Cookies
        </h3>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-600 rounded-lg">
          <div>
            <h4 className="font-medium text-slate-900 dark:text-white">Cookies Esenciales</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Necesarias para el funcionamiento básico del sitio web.
            </p>
          </div>
          <div className="text-green-600 font-medium">Siempre activas</div>
        </div>
        
        <div className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-600 rounded-lg">
          <div>
            <h4 className="font-medium text-slate-900 dark:text-white">Cookies de Análisis</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Google Analytics para entender cómo los visitantes interactúan con el sitio.
            </p>
          </div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              className="rounded border-slate-300 text-purple-600 focus:ring-purple-500"
            />
          </label>
        </div>
      </div>
      
      <div className="flex gap-3 mt-6">
        <Button 
          onClick={() => onSave(analyticsEnabled)}
          className="bg-purple-600 hover:bg-purple-700 text-white"
        >
          Guardar preferencias
        </Button>
        <Button 
          onClick={onBack}
          variant="outline"
        >
          Cancelar
        </Button>
      </div>
    </div>
  );
};

// Declarar tipos para window.gtag
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

export default CookieBanner;