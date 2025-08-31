// Payments
// Imports

import { redirect } from "next/navigation";

// Components

import PaymentsComponent from "@/components/Dashboard/Shop/Pages/Payments";

// Data

const data = [
    {
        id: 0,
        name: "BomjCraft",
        payments: [true, true, true, false, false, false, true, false, true, true, true, true, false, false]
    },
    {
        id: 1,
        name: "BomjCraft",
        payments: [true, true, true, false, false, false, true, false, true, true, true, true, false, false]
    },
    {
        id: 2,
        name: "BomjCraft",
        payments: [true, true, true, false, false, false, true, false, true, true, true, true, false, false]
    }
];

// Content

export default async function Payments({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const shop = data.find(item => item.id == Number(slug));
    if (!shop) return redirect("/dashboard/shops");

    return <PaymentsComponent shop={shop} />
}