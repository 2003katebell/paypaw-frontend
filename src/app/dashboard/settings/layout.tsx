// Layout
// Imports

import type { Metadata } from "next";

// Content
// Metadata

export const metadata: Metadata = {
    title: "Settings — PayPaw",
    robots: "index, follow, max-image-preview:none",
    openGraph: { title: "Settings — PayPaw" }
}

// Render

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <> {children} </>
}