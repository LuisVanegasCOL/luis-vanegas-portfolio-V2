import { useEffect, useState } from "react";
import { X, Sparkles, Download, Loader2, FileDown } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  onDownload: (jobDescription: string) => Promise<void>;
  computeMatches: (jobDescription: string) => string[];
  isGenerating: boolean;
};

const CVDialog = ({ open, onClose, onDownload, computeMatches, isGenerating }: Props) => {
  const [jd, setJd] = useState("");
  const [matches, setMatches] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!jd.trim()) {
      setMatches([]);
      return;
    }
    const id = setTimeout(() => setMatches(computeMatches(jd)), 250);
    return () => clearTimeout(id);
  }, [jd, computeMatches]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-hidden flex flex-col"
      >
        <div className="flex items-start justify-between p-6 md:p-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em] uppercase mb-2">
              Generar CV
            </p>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Adaptar al puesto
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-5 overflow-y-auto">
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Pega la descripción del puesto. Detectaré qué tecnologías y skills tuyas <strong>reales</strong> coinciden
            y las destacaré en una banda al inicio del CV. Sin trucos ocultos.
          </p>

          <div>
            <label
              htmlFor="jd"
              className="block font-mono text-xs text-slate-400 dark:text-slate-500 tracking-wider uppercase mb-2"
            >
              Job description
            </label>
            <textarea
              id="jd"
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="Pega aquí la descripción del puesto..."
              rows={7}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:border-purple-500 transition-colors resize-none"
            />
          </div>

          {matches.length > 0 && (
            <div className="border-l-2 border-purple-500 pl-4 py-2">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 dark:text-purple-400">
                  {matches.length} {matches.length === 1 ? "coincidencia" : "coincidencias"}
                </p>
              </div>
              <p className="font-mono text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {matches.map((m, i) => (
                  <span key={m}>
                    {i > 0 && <span className="text-slate-300 dark:text-slate-700 mx-2">·</span>}
                    {m}
                  </span>
                ))}
              </p>
            </div>
          )}

          {jd.trim() && matches.length === 0 && (
            <p className="font-mono text-xs text-slate-400 dark:text-slate-500">
              Sin coincidencias detectadas todavía. Sigue escribiendo o intenta con otro texto.
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-end gap-3 p-6 md:p-8 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onDownload("")}
            disabled={isGenerating}
            className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors disabled:opacity-50"
          >
            <FileDown className="w-4 h-4" />
            CV genérico
          </button>
          <button
            type="button"
            onClick={() => onDownload(jd)}
            disabled={isGenerating || !jd.trim()}
            className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-slate-900 dark:text-white border-b-2 border-slate-900 dark:border-white pb-1 hover:text-purple-600 hover:border-purple-600 dark:hover:text-purple-400 dark:hover:border-purple-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generando...
              </>
            ) : (
              <>
                Descargar CV adaptado
                <Download className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CVDialog;
