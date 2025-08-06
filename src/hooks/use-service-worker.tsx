import { useEffect } from 'react';

export const useServiceWorker = () => {
  useEffect(() => {
    // Solo registrar en producción
    if ('serviceWorker' in navigator && import.meta.env.PROD) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('SW registered: ', registration);
            
            // Check for updates
            registration.addEventListener('updatefound', () => {
              const newWorker = registration.installing;
              if (newWorker) {
                newWorker.addEventListener('statechange', () => {
                  if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                    // New content is available
                    if (confirm('Nueva versión disponible. ¿Recargar la página?')) {
                      window.location.reload();
                    }
                  }
                });
              }
            });
          })
          .catch((registrationError) => {
            console.log('SW registration failed: ', registrationError);
          });
      });
    }
  }, []);

  // Función para verificar si está offline
  const isOnline = () => navigator.onLine;

  // Función para mostrar notificación de offline
  const showOfflineNotification = () => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Aplicación disponible offline', {
        body: 'Puedes seguir navegando sin conexión a internet',
        icon: '/favicon.ico'
      });
    }
  };

  // Listener para cambios de conectividad
  useEffect(() => {
    const handleOnline = () => {
      console.log('App is online');
    };

    const handleOffline = () => {
      console.log('App is offline');
      showOfflineNotification();
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return {
    isOnline: isOnline(),
    showOfflineNotification
  };
};