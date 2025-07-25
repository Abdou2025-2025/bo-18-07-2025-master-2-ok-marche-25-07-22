import React, { createContext, useContext, useState, useEffect } from 'react';

export interface FeatureFlags {
  showHome: boolean;
  showRanking: boolean;
  showLegends: boolean;
  showClub: boolean;
  showChat: boolean;
  showMyTop: boolean;
  showProfile: boolean;
  showPlayer: boolean;
}

interface FeatureFlagsContextType {
  flags: FeatureFlags;
  updateFlag: (flag: keyof FeatureFlags, value: boolean) => void;
  isAdmin: boolean;
  setIsAdmin: (value: boolean) => void;
}

export const defaultFeatureFlags: FeatureFlags = {
  showHome: true,
  showRanking: true,
  showLegends: true,
  showClub: true,
  showChat: true,
  showMyTop: true,
  showProfile: true,
  showPlayer: true,
};

const FeatureFlagsContext = createContext<FeatureFlagsContextType | undefined>(undefined);

export const useFeatureFlags = () => {
  const context = useContext(FeatureFlagsContext);
  if (!context) {
    throw new Error('useFeatureFlags must be used within a FeatureFlagsProvider');
  }
  return context;
};

export const FeatureFlagsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [flags, setFlags] = useState<FeatureFlags>(() => {
    // Charger les flags depuis le localStorage ou utiliser les valeurs par défaut (tous à true)
    const stored = localStorage.getItem('featureFlags');
    return stored ? JSON.parse(stored) : { ...defaultFeatureFlags };
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('featureFlags', JSON.stringify(flags));
  }, [flags]);

  useEffect(() => {
    localStorage.setItem('isAdmin', isAdmin.toString());
  }, [isAdmin]);

  const updateFlag = (flag: keyof FeatureFlags, value: boolean) => {
    setFlags(prev => ({ ...prev, [flag]: value }));
  };

  return (
    <FeatureFlagsContext.Provider value={{ flags, updateFlag, isAdmin, setIsAdmin }}>
      {children}
    </FeatureFlagsContext.Provider>
  );
};