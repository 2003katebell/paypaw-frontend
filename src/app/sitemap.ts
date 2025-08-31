// Sitemap
// Imports

import type { MetadataRoute } from "next";

// Content

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: "https://paw.now",
            changeFrequency: "daily",
            priority: 1
        }
    ]
}