import { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionContainerProps = {
  id?: string;
  children: ReactNode;
  bg?: "white" | "slate" | "dark";
  className?: string;
};

export const SectionContainer = ({ id, children, bg = "white", className = "" }: SectionContainerProps) => {
  const bgClass =
    bg === "slate"
      ? "bg-slate-50 dark:bg-slate-950"
      : bg === "dark"
      ? "bg-slate-950 text-slate-100"
      : "bg-white dark:bg-slate-950";
  return (
    <section id={id} className={`px-6 md:px-10 py-24 md:py-32 ${bgClass} ${className}`}>
      <div className="max-w-5xl mx-auto">{children}</div>
    </section>
  );
};

type SectionEyebrowProps = {
  index: string;
  label: string;
  status?: string;
};

export const SectionEyebrow = ({ index, label, status }: SectionEyebrowProps) => (
  <div className="flex items-center justify-between mb-12">
    <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em] uppercase">
      <span className="mr-2">{index}</span>
      <span aria-hidden="true" className="mr-2">—</span>
      {label}
    </p>
    {status && (
      <span className="font-mono text-xs text-slate-400 dark:text-slate-500 tracking-[0.2em] uppercase hidden md:flex items-center gap-2">
        {status}
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
      </span>
    )}
  </div>
);

export const DisplayTitle = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2
    className={`text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.05] mb-10 max-w-4xl ${className}`}
  >
    {children}
  </h2>
);

export const AccentDivider = ({ className = "" }: { className?: string }) => (
  <motion.div
    initial={{ width: 0 }}
    whileInView={{ width: "3rem" }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.2 }}
    className={`h-px bg-purple-500 mb-8 ${className}`}
  />
);

export const SectionLead = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`text-xl md:text-2xl text-slate-800 dark:text-slate-200 leading-relaxed font-light max-w-3xl ${className}`}>
    {children}
  </p>
);

export const SectionSubtle = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <p className={`text-base text-slate-500 dark:text-slate-500 italic max-w-3xl ${className}`}>{children}</p>
);

type SpecRowProps = {
  number: string;
  label: string;
  items?: string[];
  liveIndex?: number;
  children?: ReactNode;
};

export const SpecRow = ({ number, label, items, liveIndex, children }: SpecRowProps) => (
  <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 md:gap-12 py-8 border-t border-slate-200 dark:border-slate-800 first:border-t-0">
    <div>
      <p className="font-mono text-xs text-slate-400 dark:text-slate-500 mb-1 tracking-wider">{number}</p>
      <p className="text-sm font-medium text-slate-900 dark:text-white uppercase tracking-wide">{label}</p>
    </div>
    <div>
      {items ? (
        <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
          {items.map((item, i) => (
            <li key={item} className="font-mono text-[15px] text-slate-700 dark:text-slate-300">
              <span className="text-slate-400 dark:text-slate-600 mr-1.5">·</span>
              {item}
              {liveIndex === i && (
                <span
                  className="ml-2 inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 align-middle animate-pulse"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ul>
      ) : (
        children
      )}
    </div>
  </div>
);
