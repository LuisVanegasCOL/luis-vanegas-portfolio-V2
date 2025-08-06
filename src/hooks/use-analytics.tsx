import { useEffect } from 'react';

// Google Analytics tracking ID (será configurado como variable de entorno)
const GA_TRACKING_ID = import.meta.env.VITE_GA_TRACKING_ID || 'G-XXXXXXXXXX';

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

// Cargar Google Analytics
export const initGA = () => {
  // Crear script para gtag
  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`;
  document.head.appendChild(script1);

  // Crear script para configuración
  const script2 = document.createElement('script');
  script2.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_TRACKING_ID}', {
      page_title: document.title,
      page_location: window.location.href,
    });
  `;
  document.head.appendChild(script2);
};

// Hook para usar Analytics
export const useAnalytics = () => {
  useEffect(() => {
    // Solo cargar en producción
    if (import.meta.env.PROD && GA_TRACKING_ID !== 'G-XXXXXXXXXX') {
      initGA();
    }
  }, []);

  // Función para trackear eventos
  const trackEvent = (action: string, category: string, label?: string, value?: number) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value,
      });
    }
  };

  // Función para trackear páginas
  const trackPageView = (path: string, title?: string) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('config', GA_TRACKING_ID, {
        page_path: path,
        page_title: title,
      });
    }
  };

  return { trackEvent, trackPageView };
};

// Eventos predefinidos para el portfolio
export const trackProjectView = (projectName: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'view_project', {
      event_category: 'Projects',
      event_label: projectName,
    });
  }
};

export const trackContactFormSubmit = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_submit', {
      event_category: 'Contact',
      event_label: 'Contact Form',
    });
  }
};

export const trackResumeDownload = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'file_download', {
      event_category: 'Resume',
      event_label: 'CV Download',
    });
  }
};

export const trackSkillHover = (skillName: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'skill_interaction', {
      event_category: 'Skills',
      event_label: skillName,
    });
  }
};