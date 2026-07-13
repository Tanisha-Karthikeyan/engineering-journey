"use client";

import type { ReactNode } from "react";

import { AppContextProvider } from "./app-context";

interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  return <AppContextProvider>{children}</AppContextProvider>;
}
