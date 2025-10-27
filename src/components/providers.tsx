"use client";

import type * as React from "react";
import { ThemeProvider, Toaster } from "@/components";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
      <Toaster position="top-center" />
    </ThemeProvider>
  );
}
