// Layout
// Imports

import type { Metadata } from "next";

// Content
// Metadata

export const metadata: Metadata = {
    title: "Notifications — PayPaw",
    robots: "index, follow, max-image-preview:none",
    openGraph: { title: "Notifications — PayPaw" }
}

// Render

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <> {children} </>
}