import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Platform } from "react-native";

type Language = "en" | "ar";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  isRTL: boolean;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

const STORAGE_KEY = "mystiq.language";

async function readStoredLanguage(): Promise<Language | null> {
  try {
    if (Platform.OS === "web") {
      const value = window.localStorage.getItem(STORAGE_KEY);
      return value === "ar" || value === "en" ? value : null;
    }
    const value = await AsyncStorage.getItem(STORAGE_KEY);
    return value === "ar" || value === "en" ? value : null;
  } catch {
    return null;
  }
}

async function persistLanguage(value: Language) {
  try {
    if (Platform.OS === "web") {
      window.localStorage.setItem(STORAGE_KEY, value);
      return;
    }
    await AsyncStorage.setItem(STORAGE_KEY, value);
  } catch {
    // ignore
  }
}

function applyDocumentDirection(language: Language) {
  if (Platform.OS === "web") {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }
}

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    let mounted = true;
    applyDocumentDirection("en");
    readStoredLanguage().then((stored) => {
      if (mounted && stored) {
        setLanguageState(stored);
        applyDocumentDirection(stored);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const setLanguage = useCallback((value: Language) => {
    setLanguageState(value);
    applyDocumentDirection(value);
    persistLanguage(value);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage((language === "en" ? "ar" : "en") as Language);
  }, [language, setLanguage]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      isRTL: language === "ar",
    }),
    [language, setLanguage, toggleLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

export type { Language };
