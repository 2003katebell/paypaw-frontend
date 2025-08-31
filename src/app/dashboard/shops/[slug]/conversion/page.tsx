// Conversion
// Imports

import { redirect } from "next/navigation";

// Components

import ConversionComponent from "@/components/Dashboard/Shop/Pages/Conversion";

// Data

const data = [
    {
        id: 0,
        name: "BomjCraft",
        conversion: [
            "USDT (Tether)",
            "USDT (Tether)",
            "USDT (Tether)",
            "USDT (Tether)",
            "USDT (Tether)",
            "USDC"
        ]
    },
    {
        id: 1,
        name: "BomjCraft",
        conversion: [
            "USDT (Tether)",
            "USDT (Tether)",
            "USDT (Tether)",
            "USDT (Tether)",
            "USDT (Tether)",
            "USDC"
        ]
    },
    {
        id: 2,
        name: "BomjCraft",
        conversion: [
            "USDT (Tether)",
            "USDT (Tether)",
            "USDT (Tether)",
            "USDT (Tether)",
            "USDT (Tether)",
            "USDC"
        ]
    }
];

// Content

export default async function Conversion({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const shop = data.find(item => item.id == Number(slug));
    if (!shop) return redirect("/dashboard/shops");

    return <ConversionComponent shop={shop} />
}