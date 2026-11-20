
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type Language = "en" | "hi";

const LANGUAGE_STORAGE_KEY = "ourhub_app_language";

const translations: Record<Language, Record<string, string>> = {
  en: {
    home: "Home",
    explore: "Explore",
    bookings: "Bookings",
    profile: "Profile",
    services: "Services",
    allServices: "All Services",
    popularServices: "Popular Services",
    homeServices: "Home Services",
    religiousServices: "Religious Services",
    construction: "Construction",
    automobile: "Automobile",
    eventManagement: "Event Management",
    digitalMarketing: "Digital Marketing",
    webDevelopment: "Web Development",
    search: "Search",
    viewAll: "View All",
    bookNow: "Book Now",
    requestBooking: "Request Booking",
    chooseService: "Choose a Service",
    name: "Customer Name",
    phone: "Mobile Number",
    submit: "Submit",
    cancel: "Cancel",
    continue: "Continue",
    login: "Login",
    logout: "Logout",
    myBookings: "My Bookings",
    myProfile: "My Profile",
    location: "Location",
    customerSupport: "Customer Support",
    cancellationPolicy: "Cancellation Policy",
    refundPolicy: "Refund Policy",
    terms: "Terms & Conditions",
    privacy: "Privacy Policy",
    contactUs: "Contact Us",
    aboutUs: "About Us",
    language: "Language",
    selectLanguage: "Choose Language",
    allServicesTagline: "All Services, One Hub",
  },

  hi: {
    home: "होम",
    explore: "खोजें",
    bookings: "बुकिंग",
    profile: "प्रोफ़ाइल",
    services: "सेवाएँ",
    allServices: "सभी सेवाएँ",
    popularServices: "लोकप्रिय सेवाएँ",
    homeServices: "होम सर्विसेज़",
    religiousServices: "धार्मिक सेवाएँ",
    construction: "निर्माण कार्य",
    automobile: "ऑटोमोबाइल",
    eventManagement: "इवेंट मैनेजमेंट",
    digitalMarketing: "डिजिटल मार्केटिंग",
    webDevelopment: "वेब डेवलपमेंट",
    search: "खोजें",
    viewAll: "सभी देखें",
    bookNow: "अभी बुक करें",
    requestBooking: "बुकिंग का अनुरोध करें",
    chooseService: "सेवा चुनें",
    name: "ग्राहक का नाम",
    phone: "मोबाइल नंबर",
    submit: "जमा करें",
    cancel: "रद्द करें",
    continue: "आगे बढ़ें",
    login: "लॉगिन",
    logout: "लॉगआउट",
    myBookings: "मेरी बुकिंग",
    myProfile: "मेरी प्रोफ़ाइल",
    location: "लोकेशन",
    customerSupport: "ग्राहक सहायता",
    cancellationPolicy: "रद्दीकरण नीति",
    refundPolicy: "रिफंड नीति",
    terms: "नियम और शर्तें",
    privacy: "गोपनीयता नीति",
    contactUs: "संपर्क करें",
    aboutUs: "हमारे बारे में",
    language: "भाषा",
    selectLanguage: "भाषा चुनें",
    allServicesTagline: "सभी सेवाएँ, एक ही जगह",
  },
};

type TranslationKey = keyof typeof translations.en;

type LanguageContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  isHindi: boolean;
  isLanguageReady: boolean;
  t: (key: TranslationKey | string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

type LanguageProviderProps = {
  children: ReactNode;
  initialLanguage?: Language;
};

export function LanguageProvider({
  children,
  initialLanguage = "en",
}: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const [isLanguageReady, setIsLanguageReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadLanguage() {
      try {
        const savedLanguage = await AsyncStorage.getItem(
          LANGUAGE_STORAGE_KEY
        );

        if (active && (savedLanguage === "en" || savedLanguage === "hi")) {
          setLanguageState(savedLanguage);
        }
      } catch {
        // Storage unavailable: keep the default language.
      } finally {
        if (active) {
          setIsLanguageReady(true);
        }
      }
    }

    void loadLanguage();

    return () => {
      active = false;
    };
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);

    void AsyncStorage.setItem(
      LANGUAGE_STORAGE_KEY,
      nextLanguage
    ).catch(() => {
      // Language still changes for the current app session.
    });
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "en" ? "hi" : "en");
  }, [language, setLanguage]);

  const t = useCallback(
    (key: TranslationKey | string): string => {
      return translations[language][key] ?? key;
    },
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      isHindi: language === "hi",
      isLanguageReady,
      t,
    }),
    [language, setLanguage, toggleLanguage, isLanguageReady, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider. " +
        "Wrap your app with <LanguageProvider>."
    );
  }

  return context;
}

export default LanguageContext;
