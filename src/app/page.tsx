// Home
// Imports

import type { Metadata } from "next";

// CSS

import "@/css/landing.css";

// Components

import HomeComponent from "@/components/Home/Home";

// Content
// Metadata

export const metadata: Metadata = {
    title: "PayPaw",
    description: "Accept Cryptocurrency as Pawlessly as Possible",
    robots: "index, follow, max-image-preview:none",
    openGraph: {
        title: "PayPaw",
        description: "Accept Cryptocurrency as Pawlessly as Possible"
    }
}

// Render

export default function Home() {
    return <HomeComponent />;
}