import React, { createContext, useContext, useState, ReactNode } from "react";

type AppContextValue = {
  hasPremium: boolean;
  setHasPremium: (value: boolean) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [hasPremium, setHasPremium] = useState(false);

  return (
    <AppContext.Provider value={{ hasPremium, setHasPremium }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}

