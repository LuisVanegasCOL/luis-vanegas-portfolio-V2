import { Badge } from "@/components/ui/badge";

const ResumeSection = () => {
  return (
    <section id="resume" className="section-padding px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Resumen Profesional</h2>
        <div className="h-1 w-16 bg-purple-500 mb-8"></div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Experiencia Laboral */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Experiencia Laboral</h3>
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M2 20h.01"></path>
                    <path d="M7 20v-4"></path>
                    <path d="M12 20v-8"></path>
                    <path d="M17 20V8"></path>
                    <path d="M22 4v16"></path>
                  </svg>
                  <h4 className="text-lg font-semibold">Técnico Informático</h4>
                </div>
                <p className="text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ZAIDAN IT Solutions para LIDL | Tarragona, España | 2025
                  </span>
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Resolución de incidencias N1 y N2 en entornos corporativos</li>
                  <li>Administración de Windows Server y sistemas Linux</li>
                  <li>Gestión de tickets mediante ServiceNow y herramientas de monitoreo</li>
                  <li>Configuración de equipos, redes LAN y periféricos</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M2 20h.01"></path>
                    <path d="M7 20v-4"></path>
                    <path d="M12 20v-8"></path>
                    <path d="M17 20V8"></path>
                    <path d="M22 4v16"></path>
                  </svg>
                  <h4 className="text-lg font-semibold">Técnico Informático</h4>
                </div>
                <p className="text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    LACASADELPC | Reus, España | 2024
                  </span>
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Diagnóstico y reparación de hardware (PCs, servidores)</li>
                  <li>Instalación y mantenimiento de entornos Linux y Windows</li>
                  <li>Soporte técnico personalizado y asesoría tecnológica a clientes</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M2 20h.01"></path>
                    <path d="M7 20v-4"></path>
                    <path d="M12 20v-8"></path>
                    <path d="M17 20V8"></path>
                    <path d="M22 4v16"></path>
                  </svg>
                  <h4 className="text-lg font-semibold">Ingeniero de Soporte y Proyectos</h4>
                </div>
                <p className="text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    SELECT US | Medellín, Colombia | 2024
                  </span>
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Implementación y soporte a sistemas biométricos ZKTeco</li>
                  <li>Gestión de proyectos TI y soporte a software de prenómina</li>
                  <li>Coordinación con clientes para solución de incidencias críticas</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M2 20h.01"></path>
                    <path d="M7 20v-4"></path>
                    <path d="M12 20v-8"></path>
                    <path d="M17 20V8"></path>
                    <path d="M22 4v16"></path>
                  </svg>
                  <h4 className="text-lg font-semibold">Analista de Soporte II</h4>
                </div>
                <p className="text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    Teleperformance Colombia | Bogotá, Colombia | 2022 – 2024
                  </span>
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>Administración de Active Directory, Exchange y servidores Linux</li>
                  <li>Configuración de redes LAN y acceso VPN</li>
                  <li>Soporte técnico a plataformas de clientes internacionales</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Formación Académica */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Formación Académica</h3>
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M22 9l-7-7-7 7"></path>
                    <path d="M18 15v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6"></path>
                    <path d="M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"></path>
                    <path d="M14 21v-7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v7"></path>
                  </svg>
                  <h4 className="text-lg font-semibold">Máster en Diseño y Desarrollo de Aplicaciones Web Full Stack</h4>
                </div>
                <p className="text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    CIPSA, Barcelona
                  </span>
                </p>
                <Badge variant="outline" className="border-purple-200 text-purple-700">
                  2025 (En curso)
                </Badge>
              </div>

              <div className="bg-white p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M22 9l-7-7-7 7"></path>
                    <path d="M18 15v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6"></path>
                    <path d="M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"></path>
                    <path d="M14 21v-7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v7"></path>
                  </svg>
                  <h4 className="text-lg font-semibold">Bootcamp en Desarrollo Web Fullstack con Java</h4>
                </div>
                <p className="text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    Tech Talent – Mas Carandell, España
                  </span>
                </p>
                <Badge variant="outline" className="border-purple-200 text-purple-700">
                  2025 (En curso)
                </Badge>
              </div>

              <div className="bg-white p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M22 9l-7-7-7 7"></path>
                    <path d="M18 15v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6"></path>
                    <path d="M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"></path>
                    <path d="M14 21v-7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v7"></path>
                  </svg>
                  <h4 className="text-lg font-semibold">Especialización en Ciberseguridad</h4>
                </div>
                <p className="text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    Universidad Autónoma de Occidente, Cali – Colombia
                  </span>
                </p>
                <Badge variant="outline" className="border-yellow-200 text-yellow-700">
                  2025 (Finaliza)
                </Badge>
              </div>

              <div className="bg-white p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M22 9l-7-7-7 7"></path>
                    <path d="M18 15v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6"></path>
                    <path d="M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"></path>
                    <path d="M14 21v-7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v7"></path>
                  </svg>
                  <h4 className="text-lg font-semibold">Ingeniería de Sistemas</h4>
                </div>
                <p className="text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    Universitaria de Colombia
                  </span>
                </p>
                <Badge variant="outline" className="border-green-200 text-green-700">
                  2022
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection; 