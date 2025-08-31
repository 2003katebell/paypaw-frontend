// Layout
// Imports

import type { Metadata } from "next";

// Content
// Metadata

export const metadata: Metadata = {
    title: "Loading.. — PayPaw",
    description: "Loading..",
    robots: "index, follow, max-image-preview:none",
    openGraph: {
        title: "Loading.. — PayPaw",
        description: "Loading.."
    }
}

// Render

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return <> {children} </>
}