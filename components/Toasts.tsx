"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { CheckCircle2, X } from "lucide-react";

/**
 * Toasts (design-reels spec, reel 06):
 * one fixed spot (bottom-right), max 3, repeats coalesce with a count,
 * duration 4s + 1s per 10 words (5-8s when an action is offered),
 * progress bar along the bottom edge, pause on hover/focus and while
 * the tab is hidden, role="status" so focus never moves.
 * Blocking/payment errors never go in a toast — those stay inline.
 */
export type ToastInput = {
  title: string;
  sub?: string;
  actionLabel?: string;
  onAction?: () => void;
};

type Toast = ToastInput & {
  id: number;
  count: number;
  duration: number;
  remaining: number;
  paused: boolean;
};

const ToastContext = createContext<(t: ToastInput) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

function durationFor(t: ToastInput): number {
  const words = `${t.title} ${t.sub ?? ""}`.trim().split(/\s+/).length;
  const base = 4000 + Math.floor(words / 10) * 1000;
  return t.actionLabel ? Math.min(8000, Math.max(5000, base)) : base;
}

export default function ToastProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextId = useRef(1);

  const push = useCallback((input: ToastInput) => {
    setToasts((prev) => {
      const existing = prev.find((t) => t.title === input.title);
      if (existing) {
        // Update in place + count; don't stack duplicates.
        return prev.map((t) =>
          t.id === existing.id
            ? { ...t, ...input, count: t.count + 1, remaining: t.duration }
            : t
        );
      }
      const duration = durationFor(input);
      const toast: Toast = {
        ...input,
        id: nextId.current++,
        count: 1,
        duration,
        remaining: duration,
        paused: false,
      };
      return [...prev.slice(-2), toast]; // three at most
    });
  }, []);

  const dismiss = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const setPaused = useCallback((id: number, paused: boolean) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, paused } : t)));
  }, []);

  // Countdown tick; pauses while the tab is hidden.
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setInterval(() => {
      if (document.visibilityState === "hidden") return;
      setToasts((prev) =>
        prev
          .map((t) => (t.paused ? t : { ...t, remaining: t.remaining - 100 }))
          .filter((t) => t.remaining > 0)
      );
    }, 100);
    return () => clearInterval(timer);
  }, [toasts.length]);

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[60] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            onMouseEnter={() => setPaused(t.id, true)}
            onMouseLeave={() => setPaused(t.id, false)}
            onFocus={() => setPaused(t.id, true)}
            onBlur={() => setPaused(t.id, false)}
            className="relative overflow-hidden rounded-lg bg-surface shadow-lg"
          >
            <div className="flex items-start gap-3 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14B8A6]" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-white">
                  {t.title}
                  {t.count > 1 && (
                    <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-caption tabular-nums">
                      ×{t.count}
                    </span>
                  )}
                </p>
                {t.sub && <p className="text-sm text-white">{t.sub}</p>}
                {t.actionLabel && (
                  <button
                    type="button"
                    onClick={() => {
                      t.onAction?.();
                      dismiss(t.id);
                    }}
                    className="mt-1 inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4"
                  >
                    {t.actionLabel}
                  </button>
                )}
              </div>
              <span className="text-caption tabular-nums text-white" aria-hidden="true">
                {(t.remaining / 1000).toFixed(1)}s
              </span>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label={`Dismiss: ${t.title}`}
                className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-1 w-full origin-left bg-[#14B8A6]"
              style={{
                transform: `scaleX(${Math.max(0, t.remaining / t.duration)})`,
              }}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
