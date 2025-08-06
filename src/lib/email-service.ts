export interface EmailData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export class EmailService {
  // Servicio principal: Formspree
  static async sendViaFormspree(data: EmailData): Promise<Response> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('email', data.email);
    formData.append('subject', data.subject || 'Contacto desde portfolio');
    formData.append('message', data.message);
    formData.append('_to', 'contacto@luisvanegasdev.es');
    formData.append('_subject', `Nuevo mensaje de ${data.name} - ${data.subject || 'Contacto'}`);
    formData.append('_next', 'https://luisvanegasdev.es/');
    formData.append('_format', 'plain');

    return fetch("https://formspree.io/f/xovdvvgj", {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });
  }

  // Servicio alternativo: EmailJS (gratuito)
  static async sendViaEmailJS(data: EmailData): Promise<Response> {
    // EmailJS como backup - necesitarías configurar una cuenta
    const templateParams = {
      from_name: data.name,
      from_email: data.email,
      subject: data.subject || 'Contacto desde portfolio',
      message: data.message,
      to_email: 'contacto@luisvanegasdev.es',
    };

    // Esta es una implementación de ejemplo - necesitarías las credenciales de EmailJS
    return fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: 'YOUR_SERVICE_ID',
        template_id: 'YOUR_TEMPLATE_ID',
        user_id: 'YOUR_USER_ID',
        template_params: templateParams,
      }),
    });
  }

  // Método principal con fallback
  static async sendEmail(data: EmailData): Promise<{ success: boolean; message: string }> {
    try {
      // Intenta con Formspree primero
      const response = await this.sendViaFormspree(data);
      
      if (response.ok) {
        return {
          success: true,
          message: `¡Mensaje enviado exitosamente! Gracias ${data.name}, te responderé a ${data.email} lo antes posible.`
        };
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al enviar el mensaje');
      }
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      return {
        success: false,
        message: "Hubo un problema al enviar tu mensaje. Por favor, inténtalo de nuevo o escríbeme directamente a contacto@luisvanegasdev.es"
      };
    }
  }
}