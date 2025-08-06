import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import AnimatedSection from "@/components/ui/animated-section";
import { trackContactFormSubmit } from "@/hooks/use-analytics";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";
import { EmailService } from "@/lib/email-service";

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      const result = await EmailService.sendEmail(data);
      
      if (result.success) {
        trackContactFormSubmit();
        toast({
          title: "¡Mensaje enviado exitosamente!",
          description: result.message,
        });
        reset();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error('Error al enviar mensaje:', error);
      toast({
        title: "Error al enviar mensaje",
        description: error instanceof Error ? error.message : "Error desconocido. Por favor, inténtalo de nuevo o escríbeme directamente a contacto@luisvanegasdev.es",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding px-6 md:px-10 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-slate-900 dark:text-white">Contacto</h2>
          <div className="h-1 w-16 bg-primary mb-8"></div>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-12 max-w-2xl">
            ¿Tienes alguna pregunta o propuesta? No dudes en contactarme. Estaré encantado de escuchar tus ideas.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12">
          <AnimatedSection delay={0.1}>
            <Card className="p-8 border-0 shadow-xl rounded-2xl bg-white dark:bg-slate-800 dark:shadow-slate-900/20">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">
                    Nombre *
                  </Label>
                  <Input
                    id="name"
                    {...register("name")}
                    placeholder="Tu nombre completo"
                    className={`rounded-lg border-slate-200 dark:border-slate-600 focus:border-primary dark:bg-slate-700 dark:text-white ${
                      errors.name ? "border-red-500 focus:border-red-500" : ""
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="email" className="text-slate-700 dark:text-slate-300">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="tu@email.com"
                    className={`rounded-lg border-slate-200 dark:border-slate-600 focus:border-primary dark:bg-slate-700 dark:text-white ${
                      errors.email ? "border-red-500 focus:border-red-500" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="subject" className="text-slate-700 dark:text-slate-300">
                    Asunto
                  </Label>
                  <Input
                    id="subject"
                    {...register("subject")}
                    placeholder="Asunto del mensaje (opcional)"
                    className={`rounded-lg border-slate-200 dark:border-slate-600 focus:border-primary dark:bg-slate-700 dark:text-white ${
                      errors.subject ? "border-red-500 focus:border-red-500" : ""
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="message" className="text-slate-700 dark:text-slate-300">
                    Mensaje *
                  </Label>
                  <Textarea
                    id="message"
                    {...register("message")}
                    placeholder="Escribe tu mensaje aquí... (mínimo 10 caracteres)"
                    rows={5}
                    className={`rounded-lg border-slate-200 dark:border-slate-600 focus:border-primary dark:bg-slate-700 dark:text-white ${
                      errors.message ? "border-red-500 focus:border-red-500" : ""
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 rounded-lg py-6 text-white font-semibold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Enviando mensaje...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m22 2-7 20-4-9-9-4Z"/>
                        <path d="M22 2 11 13"/>
                      </svg>
                      Enviar mensaje
                    </div>
                  )}
                </Button>
              </form>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-6 text-slate-800 dark:text-white">Información de contacto</h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="mt-1 bg-primary/10 dark:bg-primary/20 p-3 rounded-full text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail">
                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-slate-800 dark:text-white">Email</p>
                      <a href="mailto:contacto@luisvanegasdev.es" className="text-slate-600 dark:text-slate-300 hover:text-primary">
                        contacto@luisvanegasdev.es
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-1 bg-primary/10 dark:bg-primary/20 p-3 rounded-full text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-slate-800 dark:text-white">Teléfono</p>
                      <a href="tel:+34673431587" className="text-slate-600 dark:text-slate-300 hover:text-primary">
                        (+34) 673 431 587
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-1 bg-primary/10 dark:bg-primary/20 p-3 rounded-full text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-slate-800 dark:text-white">Ubicación</p>
                      <p className="text-slate-600 dark:text-slate-300">
                        Tarragona, España
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-6 text-slate-800 dark:text-white">Conéctate conmigo</h3>
                <div className="flex gap-4">
                  <a 
                    href="https://www.linkedin.com/in/luisvanegasdev/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white dark:bg-slate-700 hover-lift shadow-sm text-primary p-3 rounded-full border border-slate-200 dark:border-slate-600"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                  <a 
                    href="https://github.com/LuisVanegasCOL" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white dark:bg-slate-700 hover-lift shadow-sm text-primary p-3 rounded-full border border-slate-200 dark:border-slate-600"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                      <path d="M9 18c-4.51 2-5-2-7-2"></path>
                    </svg>
                  </a>
                </div>
              </div>

              <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-purple-50 dark:from-primary/10 dark:to-purple-900/20 border border-primary/10 dark:border-primary/20">
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-white">Disponibilidad</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  Actualmente estoy disponible para proyectos freelance y oportunidades laborales. 
                  No dudes en contactarme para discutir cómo puedo ayudarte.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
