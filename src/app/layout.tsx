// Layout
// Imports

import { cookies } from "next/headers";
import localFont from "next/font/local";

// CSS

import "@/css/app.css";

// Components

import Layout from "@/components/Layout";

// App
// Font

const SanFranciscoProDisplay = localFont({
    src: [
        { path: "../../public/Fonts/Ultralight.otf", weight: "100" },
        { path: "../../public/Fonts/Thin.otf", weight: "200" },
        { path: "../../public/Fonts/Light.otf", weight: "300" },
        { path: "../../public/Fonts/Regular.otf", weight: "400" },
        { path: "../../public/Fonts/Medium.otf", weight: "500" },
        { path: "../../public/Fonts/Semibold.otf", weight: "600" },
        { path: "../../public/Fonts/Bold.otf", weight: "700" },
        { path: "../../public/Fonts/Heavy.otf", weight: "800" },
        { path: "../../public/Fonts/Black.otf", weight: "900" }
    ],
    variable: "--font-family"
});

// Content

export default async function RootLayout({ children }: { children: React.ReactNode }) {
    const lang = (await cookies()).get("paypaw.lang")?.value || (navigator.language.includes("ru") ? "ru" : "en");

    return <html lang="ru" className={`${SanFranciscoProDisplay.variable} font-sans`}>
        <head>
            <meta name="robots" content="max-image-preview:none" />
            <meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1" />

            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="PayPaw" />

            <meta name="twitter:site" content="PayPaw" />
            <meta name="twitter:card" content="summary_large_image" />

            <meta property="fb:app_id" content="PayPaw" />
            <meta name="application-name" content="PayPaw" />
            <meta name="keywords" content="pay, paw, paypaw" />
        </head>

        <body>
            <Layout lang={lang}> {children} </Layout>
        </body>
    </html>
}
