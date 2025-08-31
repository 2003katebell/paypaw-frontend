// Layout
// Imports

"use client";

import {
    useState,
    useEffect,
    useContext,
    createContext
} from "react";

import { setCookie } from "cookies-next/client";

// Content

interface StateContextType {
    lang: string
    notification: boolean
    setNewLang: (n: string) => void
    setNewNotification: (n: boolean) => void
}

const StateContext = createContext<StateContextType>({} as StateContextType);

export function useContextState() { return useContext(StateContext); }
export function StateProvider({ langCookie, children }: { langCookie: string, children: React.ReactNode }) {
    // Variables

    const [lang, setLang] = useState(langCookie);
    const [notification, setNotification] = useState(false);

    // Language

    const setNewLang = (n: string) => setLang(n);
    useEffect(() => {
        if (lang) setCookie("paypaw.lang", lang);
        else setCookie("paypaw.lang", navigator.language.includes("ru") ? "ru" : "en");
    }, [lang]);

    // Nofications

    const setNewNotification = (n: boolean) => setNotification(n);

    // Render

    return <StateContext.Provider value={{
        lang, notification,
        setNewLang, setNewNotification
    }}>
        <div className="wrapper"> {children} </div>
    </StateContext.Provider>
}

// Render

export default function Layout({ lang, children }: { lang: string, children: React.ReactNode }) {
    return <StateProvider langCookie={lang}> {children} </StateProvider>
}