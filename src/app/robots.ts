// Robots
// Imports

import type { MetadataRoute } from "next";

// Content

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/"
        },
        sitemap: "https://paw.now/sitemap.xml"
    }
}