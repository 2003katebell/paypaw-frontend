// Layout
// Imports

import type { Metadata } from "next";

// Components

import Header from "@/components/Dashboard/Header";

// Content
// Metadata

export const metadata: Metadata = {
    title: "Dashboard — PayPaw",
    description: "Dashboard",
    robots: "index, follow, max-image-preview:none",
    openGraph: {
        title: "Dashboard — PayPaw",
        description: "Dashboard"
    }
}

// Render

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <>
        <Header />
        {children}
    </>
}