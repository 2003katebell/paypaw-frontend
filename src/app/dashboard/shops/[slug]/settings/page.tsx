// Settings
// Imports

import { redirect } from "next/navigation";

// Components

import SettingsComponent from "@/components/Dashboard/Shop/Pages/Settings";

// Data

const data = [
    {
        id: 0,
        name: "BomjCraft",
        domain: "https://bomjcraft.xyz/",
        status: 0,
        API: "g9510gbrakadabralalagla951f",
        paymentTolerance: 50
    },
    {
        id: 1,
        name: "BomjCraft",
        domain: "https://bomjcraft.xyz/",
        status: 1,
        API: "g9510gbrakadabralalagla951f",
        paymentTolerance: 50
    },
    {
        id: 2,
        name: "BomjCraft",
        domain: "https://bomjcraft.xyz/",
        status: 2,
        API: "g9510gbrakadabralalagla951f",
        paymentTolerance: 50
    }
];

// Content

export default async function Settings({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const shop = data.find(item => item.id == Number(slug));
    if (!shop) return redirect("/dashboard/shops");

    return <SettingsComponent shop={shop} />
}