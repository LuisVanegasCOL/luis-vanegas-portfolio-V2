
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "@/hooks/use-translations";

const ResumeSection = () => {
  const { t } = useTranslations();
  
  return (
    <section id="resume" className="section-padding px-6 md:px-10 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-slate-900 dark:text-white">{t("resume", "title")}</h2>
        <div className="h-1 w-16 bg-purple-500 mb-8"></div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Experiencia Laboral */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">{t("resume", "workExperience")}</h3>
            <div className="space-y-8">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M2 20h.01"></path>
                    <path d="M7 20v-4"></path>
                    <path d="M12 20v-8"></path>
                    <path d="M17 20V8"></path>
                    <path d="M22 4v16"></path>
                  </svg>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{t("resume", "currentJob")}</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {t("resume", "currentJobCompany")}
                  </span>
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                  {(t("resume", "currentJobTasks") as string[]).map((task, index) => (
                    <li key={index}>{task}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M2 20h.01"></path>
                    <path d="M7 20v-4"></path>
                    <path d="M12 20v-8"></path>
                    <path d="M17 20V8"></path>
                    <path d="M22 4v16"></path>
                  </svg>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{t("resume", "previousJob1")}</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {t("resume", "previousJob1Company")}
                  </span>
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                  {(t("resume", "previousJob1Tasks") as string[]).map((task, index) => (
                    <li key={index}>{task}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M2 20h.01"></path>
                    <path d="M7 20v-4"></path>
                    <path d="M12 20v-8"></path>
                    <path d="M17 20V8"></path>
                    <path d="M22 4v16"></path>
                  </svg>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{t("resume", "previousJob2")}</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {t("resume", "previousJob2Company")}
                  </span>
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                  {(t("resume", "previousJob2Tasks") as string[]).map((task, index) => (
                    <li key={index}>{task}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M2 20h.01"></path>
                    <path d="M7 20v-4"></path>
                    <path d="M12 20v-8"></path>
                    <path d="M17 20V8"></path>
                    <path d="M22 4v16"></path>
                  </svg>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{t("resume", "previousJob3")}</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {t("resume", "previousJob3Company")}
                  </span>
                </p>
                <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                  {(t("resume", "previousJob3Tasks") as string[]).map((task, index) => (
                    <li key={index}>{task}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Formación Académica */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-slate-900 dark:text-white">{t("resume", "education")}</h3>
            <div className="space-y-8">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M22 9l-7-7-7 7"></path>
                    <path d="M18 15v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6"></path>
                    <path d="M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"></path>
                    <path d="M14 21v-7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v7"></path>
                  </svg>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{t("resume", "education1")}</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {t("resume", "education1School")}
                  </span>
                </p>
                <p className="text-slate-600 dark:text-slate-400 mb-3 text-sm">
                  {t("resume", "education1Description")}
                </p>
                <Badge variant="outline" className="border-purple-200 text-purple-700 dark:border-purple-400 dark:text-purple-300">
                  {t("resume", "education1Status")}
                </Badge>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M22 9l-7-7-7 7"></path>
                    <path d="M18 15v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6"></path>
                    <path d="M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"></path>
                    <path d="M14 21v-7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v7"></path>
                  </svg>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{t("resume", "education2")}</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {t("resume", "education2School")}
                  </span>
                </p>
                <p className="text-slate-600 dark:text-slate-400 mb-3 text-sm">
                  {t("resume", "education2Description")}
                </p>
                <Badge variant="outline" className="border-purple-200 text-purple-700 dark:border-purple-400 dark:text-purple-300">
                  {t("resume", "education2Status")}
                </Badge>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M22 9l-7-7-7 7"></path>
                    <path d="M18 15v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6"></path>
                    <path d="M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"></path>
                    <path d="M14 21v-7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v7"></path>
                  </svg>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{t("resume", "education3")}</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {t("resume", "education3School")}
                  </span>
                </p>
                <p className="text-slate-600 dark:text-slate-400 mb-3 text-sm">
                  {t("resume", "education3Description")}
                </p>
                <Badge variant="outline" className="border-yellow-200 text-yellow-700 dark:border-yellow-400 dark:text-yellow-300">
                  {t("resume", "education3Status")}
                </Badge>
              </div>

              <div className="bg-white dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500">
                    <path d="M22 9l-7-7-7 7"></path>
                    <path d="M18 15v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6"></path>
                    <path d="M6 10V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"></path>
                    <path d="M14 21v-7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v7"></path>
                  </svg>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{t("resume", "education4")}</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {t("resume", "education4School")}
                  </span>
                </p>
                <p className="text-slate-600 dark:text-slate-400 mb-3 text-sm">
                  {t("resume", "education4Description")}
                </p>
                <Badge variant="outline" className="border-green-200 text-green-700 dark:border-green-400 dark:text-green-300">
                  {t("resume", "education4Status")}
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
