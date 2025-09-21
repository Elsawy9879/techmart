"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  show: boolean;
  onClose: () => void;
}

export default function Toast({ message, show, onClose }: ToastProps) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onClose, 2000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  return (
    <div
      className={cn(
        "fixed bottom-5 right-5 z-50 rounded-lg bg-primary text-primary-foreground px-4 py-2 shadow-lg transition-all duration-300",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      )}
    >
      {message}
    </div>
  );
}
