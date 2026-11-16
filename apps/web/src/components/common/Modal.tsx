"use client";

import { Clock3, X } from "lucide-react";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { createPortal } from "react-dom";

type ComingSoonHandler = (message?: string) => void;

const ComingSoonContext = createContext<ComingSoonHandler | null>(null);

export function useComingSoon() {
  const context = useContext(ComingSoonContext);
  if (!context) {
    throw new Error("useComingSoon must be used within ComingSoonProvider");
  }
  return context;
}

interface ComingSoonProviderProps {
  children: React.ReactNode;
}

export function ComingSoonProvider({ children }: ComingSoonProviderProps) {
  const [message, setMessage] = useState<string | null>(null);

  const showComingSoon = useCallback<ComingSoonHandler>((nextMessage) => {
    setMessage(nextMessage ?? "This feature is coming soon.");
  }, []);

  const close = useCallback(() => setMessage(null), []);

  useEffect(() => {
    if (!message) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [message, close]);

  return (
    <ComingSoonContext.Provider value={showComingSoon}>
      {children}
      {message && typeof document !== "undefined"
        ? createPortal(
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-[#142B45]/45 p-4 backdrop-blur-[2px]"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) close();
              }}
            >
              <section
                aria-labelledby="coming-soon-title"
                aria-describedby="coming-soon-message"
                aria-modal="true"
                role="dialog"
                className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
              >
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#51439A]/10 text-[#51439A]">
                    <Clock3 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <button
                    type="button"
                    aria-label="Close dialog"
                    onClick={close}
                    className="rounded-lg p-2 text-[#64748B] transition-colors hover:bg-[#F7F9FC] hover:text-[#142B45]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <h2
                  id="coming-soon-title"
                  className="text-lg font-bold text-[#142B45]"
                >
                  Coming soon
                </h2>
                <p
                  id="coming-soon-message"
                  className="mt-2 text-sm leading-6 text-[#64748B]"
                >
                  {message}
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-6 min-h-11 w-full rounded-full bg-[#51439A] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#433587] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#51439A]"
                >
                  Got it
                </button>
              </section>
            </div>,
            document.body,
          )
        : null}
    </ComingSoonContext.Provider>
  );
}

export default function Modal() {
  return null;
}
