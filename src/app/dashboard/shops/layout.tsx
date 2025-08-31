// Layout
// Imports

import type { Metadata } from "next";

// Content
// Metadata

export const metadata: Metadata = {
    title: "Shops — PayPaw",
    robots: "index, follow, max-image-preview:none",
    openGraph: { title: "Shops — PayPaw" }
}

// Render

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <> {children} </>
}