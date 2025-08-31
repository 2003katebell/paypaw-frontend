// Layout
// Imports

import type { Metadata } from "next";

// Content
// Metadata

export const metadata: Metadata = {
    title: "Create Shop — PayPaw",
    robots: "index, follow, max-image-preview:none",
    openGraph: { title: "Create Shop — PayPaw" }
}

// Render

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <> {children} </>
}