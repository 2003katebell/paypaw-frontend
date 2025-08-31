// Layout
// Imports

import type { Metadata } from "next";
import { redirect } from "next/navigation";

// Components

import Aside from "@/components/Dashboard/Shop/Aside";
import Header from "@/components/Dashboard/Shop/Header";
import Pagination from "@/components/Dashboard/Shop/Pagination";

// Data

const data = [
    {
        id: 0,
        name: "BomjCraft",
        charts: {
            income: {
                percent: "+7.8",
                value: 1507.48
            },
            receipt: {
                percent: "-11.3",
                value: 28.99
            },
            payments: {
                percent: "+3.2",
                value: 52
            },
            conversion: {
                percent: "+0.7",
                value: 87.5
            }
        }
    },
    {
        id: 1,
        name: "BomjCraft",
        charts: {
            income: {
                percent: "+7.8",
                value: 1507.48
            },
            receipt: {
                percent: "-11.3",
                value: 28.99
            },
            payments: {
                percent: "+3.2",
                value: 52
            },
            conversion: {
                percent: "+0.7",
                value: 87.5
            }
        }
    },
    {
        id: 2,
        name: "BomjCraft",
        charts: {
            income: {
                percent: "+7.8",
                value: 1507.48
            },
            receipt: {
                percent: "-11.3",
                value: 28.99
            },
            payments: {
                percent: "+3.2",
                value: 52
            },
            conversion: {
                percent: "+0.7",
                value: 87.5
            }
        }
    }
];

// Content
// Metadata

export const metadata: Metadata = {
    title: "Shop Control — PayPaw",
    robots: "index, follow, max-image-preview:none",
    openGraph: { title: "Shop Control — PayPaw" }
}

// Render

export default async function RootLayout({ children, params }: { children: React.ReactNode, params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const shop = data.find(item => item.id == Number(slug));
    if (!shop) return redirect("/dashboard/shops");


    return <main className="main main-padd">
        <Pagination shop={shop} />
        <section className="page__store-managment">
            <div className="store-managment__container container">
                <div className="store-managment__inner">
                    <Header shop={shop} />
                    <div className="store-managment__content">
                        <Aside shop={shop} />
                        {children}
                    </div>
                </div>
            </div>
        </section>
    </main>
}