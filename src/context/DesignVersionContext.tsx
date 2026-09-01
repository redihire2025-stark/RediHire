import React, { createContext, useContext, useEffect, useState } from 'react';

export type DesignVersion = 'v1' | 'v2';

const STORAGE_KEY = 'redihire-design-version';
const DEFAULT_VERSION: DesignVersion = 'v2';

interface DesignVersionContextValue {
  version: DesignVersion;
  setVersion: (version: DesignVersion) => void;
}

const DesignVersionContext = createContext<DesignVersionContextValue | undefined>(undefined);

export const DesignVersionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [version, setVersion] = useState<DesignVersion>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'v1' || saved === 'v2' ? saved : DEFAULT_VERSION;
    } catch {
      return DEFAULT_VERSION;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, version);
    } catch {
      // ignore storage failures (e.g. private browsing)
    }
  }, [version]);

  return (
    <DesignVersionContext.Provider value={{ version, setVersion }}>
      {children}
    </DesignVersionContext.Provider>
  );
};

export function useDesignVersion(): DesignVersionContextValue {
  const ctx = useContext(DesignVersionContext);
  if (!ctx) {
    throw new Error('useDesignVersion must be used within a DesignVersionProvider');
  }
  return ctx;
}
