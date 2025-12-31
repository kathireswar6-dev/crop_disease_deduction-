import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

const LanguageContext = createContext();

const GOOGLE_API_KEY = "AIzaSyAhXfyT5xoJWeX--9Z2fXLMMpl1SIwZgkg";

// Async translation utility
const translateAPI = async (text, from, to) => {
  if (from === to || !text) return text;
  const response = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${GOOGLE_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: text, source: from, target: to, format: "text" }),
    }
  );
  const data = await response.json();
  return data.data?.translations?.[0]?.translatedText || text;
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() =>
    window.localStorage.getItem("lang") || "en"
  );

  // Sync language to localStorage
  useEffect(() => {
    window.localStorage.setItem("lang", language);
  }, [language]);

  // Translate function must always be awaited in the UI
  const translate = useCallback(
    async (text) => await translateAPI(text, "en", language),
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translate }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
