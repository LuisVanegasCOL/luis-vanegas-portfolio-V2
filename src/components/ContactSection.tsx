import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ArrowUpRight, Loader2 } from "lucide-react";
import AnimatedSection from "@/components/ui/animated-section";
import {
  SectionContainer,
  SectionEyebrow,
  DisplayTitle,
  AccentDivider,
  SectionLead,
  SpecRow,
} from "@/components/ui/section";
import { trackContactFormSubmit } from "@/hooks/use-analytics";
import { contactSchema, type ContactFormData } from "@/lib/contact-schema";
import { EmailService } from "@/lib/email-service";

const inputClass =
  "w-full bg-transparent border-0 border-b border-slate-300 dark:border-slate-700 px-0 py-2 text-base text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-purple-500 transition-colors";

const ContactSection = () => {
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
        toast.success("¡Mensaje enviado exitosamente!", { description: result.message });
        reset();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error("Error al enviar mensaje:", error);
      toast.error("Error al enviar mensaje", {
        description:
          error instanceof Error
            ? error.message
            : "Error desconocido. Por favor, escríbeme directamente a luisvanegraes@gmail.com",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionContainer id="contact" bg="slate">
      <AnimatedSection>
        <SectionEyebrow index="06" label="Contacto" status="Disponible" />
      </AnimatedSection>

      <AnimatedSection delay={0.05}>
        <DisplayTitle>Hablemos.</DisplayTitle>
      </AnimatedSection>

      <AccentDivider />

      <AnimatedSection delay={0.15}>
        <div className="mb-16">
          <SectionLead>
            ¿Tienes una idea, un proyecto o una oportunidad? Cuéntame y te respondo en menos de 24 horas.
          </SectionLead>
        </div>
      </AnimatedSection>

      <div className="border-t border-slate-200 dark:border-slate-800">
        <SpecRow number="01" label="Email">
          <a
            href="mailto:luisvanegraes@gmail.com"
            className="font-mono text-[15px] text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            luisvanegraes@gmail.com
          </a>
        </SpecRow>
        <SpecRow number="02" label="Teléfono">
          <a
            href="tel:+34711257367"
            className="font-mono text-[15px] text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            (+34) 711 257 367
          </a>
        </SpecRow>
        <SpecRow number="03" label="Ubicación">
          <span className="font-mono text-[15px] text-slate-700 dark:text-slate-300">Lleida, España</span>
        </SpecRow>
        <SpecRow number="04" label="Redes">
          <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
            <li>
              <a
                href="https://www.linkedin.com/in/luis-ricardo-vanegas-granados-a4061920a/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[15px] text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/LuisVanegasCOL"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[15px] text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </SpecRow>
      </div>

      <AnimatedSection delay={0.2}>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-20 max-w-2xl space-y-8">
          <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em] uppercase mb-4">
            O envíame un mensaje
          </p>

          <div>
            <label htmlFor="name" className="block font-mono text-xs text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-2">
              Nombre
            </label>
            <input
              id="name"
              {...register("name")}
              placeholder="Tu nombre completo"
              className={inputClass}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block font-mono text-xs text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="tu@email.com"
              className={inputClass}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="subject" className="block font-mono text-xs text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-2">
              Asunto
            </label>
            <input
              id="subject"
              {...register("subject")}
              placeholder="Opcional"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="message" className="block font-mono text-xs text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-2">
              Mensaje
            </label>
            <textarea
              id="message"
              {...register("message")}
              placeholder="Cuéntame en qué puedo ayudarte..."
              rows={4}
              className={`${inputClass} resize-none`}
            />
            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 text-base font-medium text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-white pb-1 hover:text-purple-600 hover:border-purple-600 dark:hover:text-purple-400 dark:hover:border-purple-400 transition-colors disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Enviando...
              </>
            ) : (
              <>
                Enviar mensaje <ArrowUpRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </AnimatedSection>
    </SectionContainer>
  );
};

export default ContactSection;
