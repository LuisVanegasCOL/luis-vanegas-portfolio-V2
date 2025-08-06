# Configuración de Formspree para contacto@luisvanegasdev.es

## 📧 **Pasos para configurar Formspree:**

### **1. Crear cuenta en Formspree**
1. Ve a [formspree.io](https://formspree.io)
2. Crea una cuenta gratuita
3. Verifica tu email

### **2. Crear nuevo endpoint**
1. En tu dashboard, haz clic en "New Form"
2. **Configuración importante:**
   - **Form Name:** `Luis Vanegas Portfolio Contact`
   - **Email Address:** `contacto@luisvanegasdev.es`
   - **Redirect URL:** `https://luisvanegasdev.es/`

### **3. Configurar el endpoint**
1. Copia el endpoint URL (ej: `https://formspree.io/f/YOUR_FORM_ID`)
2. En `src/lib/email-service.ts`, reemplaza `xovdvvgj` con tu nuevo form ID

### **4. Configuraciones adicionales (opcional)**
- **Spam Protection:** Activar
- **Notification Email:** Configurar para recibir notificaciones
- **Auto-response:** Configurar respuesta automática

### **5. Verificar funcionamiento**
1. Guarda los cambios
2. Haz commit y push del código
3. Prueba el formulario en https://luisvanegasdev.es

## ⚙️ **Configuración actual del código:**

```typescript
// En src/lib/email-service.ts
return fetch("https://formspree.io/f/xovdvvgj", {
  method: "POST",
  body: formData,
  headers: {
    'Accept': 'application/json'
  }
});
```

## ✅ **Beneficios de la nueva implementación:**

- ✅ **Validación completa** con Zod y React Hook Form
- ✅ **Email personalizado** contacto@luisvanegasdev.es
- ✅ **Mejor UX** con estados de carga y errores
- ✅ **Tracking** de Analytics
- ✅ **Responsive** y accesible
- ✅ **Fallback** para errores

## 🔧 **Para cambiar el endpoint:**

1. Reemplaza `xovdvvgj` con tu nuevo form ID en:
   - `src/lib/email-service.ts` línea 15

## 📊 **Límites de Formspree gratuito:**
- ✅ 50 emails/mes
- ✅ Spam protection
- ✅ File uploads (hasta 10MB)
- ✅ Unlimited forms