"use client";

import { ReactNode } from "react";

export function Reveal({
  children,
  className,
  // Kept for API compatibility with earlier implementation.
  // We intentionally disable scroll-reveal animations for a clean static feel.
  delayMs: _delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  return <div className={className}>{children}</div>;
}

