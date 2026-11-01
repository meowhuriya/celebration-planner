"use client";

import { useEffect, type RefObject } from "react";

interface UseModalDismissOptions {
  isOpen: boolean;
  onClose: () => void;
  containerRef?: RefObject<HTMLElement | null>;
  lockScroll?: boolean;
}

/**
 * Custom hook to handle accessible modal dismissal (Escape key & body scroll lock).
 */
export function useModalDismiss({
  isOpen,
  onClose,
  containerRef,
  lockScroll = true,
}: UseModalDismissOptions): void {
  useEffect(() => {
    if (!isOpen) return;

    // 1. Escape key handler
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    // 2. Lock body scroll if desired
    const originalOverflow = document.body.style.overflow;
    if (lockScroll) {
      document.body.style.overflow = "hidden";
    }

    // 3. Auto-focus container if provided
    if (containerRef?.current) {
      containerRef.current.focus();
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (lockScroll) {
        document.body.style.overflow = originalOverflow;
      }
    };
  }, [isOpen, onClose, containerRef, lockScroll]);
}
