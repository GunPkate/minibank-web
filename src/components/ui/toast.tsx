"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Icon } from "./icon";

const ToastContext = createContext<(text: string) => void>(() => {});

export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ text: string } | null>(null);
  const show = useCallback((text: string) => setToast({ text }), []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext value={show}>
      {children}
      <div
        role="status"
        className="pointer-events-none fixed inset-x-4 bottom-6 z-60 flex justify-center"
      >
        {toast && (
          <p className="flex items-center gap-2 rounded-lg border border-line bg-surface-overlay px-4 py-3 text-body text-ink-strong shadow-overlay">
            <Icon name="check" className="text-success-ink" />
            {toast.text}
          </p>
        )}
      </div>
    </ToastContext>
  );
}
