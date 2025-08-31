// Manifest
// Imports

import type { MetadataRoute } from "next";

// Content

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "PayPaw",
        short_name: "PayPaw",
        description: "Accept Cryptocurrency as Pawlessly as Possible",
        start_url: "/",
        display: "standalone",
        background_color: "#000000",
        theme_color: "#000000",
        icons: [
            {
                src: "/icon.ico",
                sizes: "any",
                type: "image/x-icon",
                purpose: "any"
            },
            {
                src: "/icon.ico",
                sizes: "any",
                type: "image/x-icon",
                purpose: "maskable"
            }
        ]
    }
}