/// <reference types="vite/client" />

type GtagCommand = "config" | "event" | "consent" | "js" | "set";

interface Window {
  gtag: (command: GtagCommand, ...args: unknown[]) => void;
  dataLayer: unknown[];
}
