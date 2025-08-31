// Transactions
// Imports

import { redirect } from "next/navigation";

// Components

import TransactionsComponent from "@/components/Dashboard/Shop/Pages/Transactions";

// Data

const data = [
    {
        id: 0,
        name: "BomjCraft",
        transactions: [
            {
                transaction: "TAW6JqZoi4N...TxgcCN1wtLD",
                status: 0,
                amount: 100000,
                id: 169450164,
                date: "09.05.2025 03:31",
                crypto: {
                    key: "BTC",
                    prefix: "+",
                    value: 0.0526916,
                    estimated: 99.80
                },
                details: {
                    hash: "22c513e0e2ab566c2d95...3e87cbccb308b753fbdd7a6dd8f99ef",
                    confirmations: "64/64",
                    blocks: 72050792
                }
            },
            {
                transaction: "TAW6JqZoi4N...TxgcCN1wtLD",
                status: 1,
                amount: 200000,
                id: 169450165,
                date: "08.05.2025 03:31",
                crypto: {
                    key: "BTC",
                    prefix: "+",
                    value: 0.0526916,
                    estimated: 99.80
                },
                details: {
                    hash: "22c513e0e2ab566c2d95...3e87cbccb308b753fbdd7a6dd8f99ef",
                    confirmations: "64/64",
                    blocks: 72050792
                }
            },
            {
                transaction: "TAW6JqZoi4N...TxgcCN1wtLD",
                status: 2,
                amount: 300000,
                id: 169450166,
                date: "07.05.2025 03:31",
                crypto: {
                    key: "BTC",
                    prefix: "+",
                    value: 0.0526916,
                    estimated: 99.80
                },
                details: {
                    hash: "22c513e0e2ab566c2d95...3e87cbccb308b753fbdd7a6dd8f99ef",
                    confirmations: "64/64",
                    blocks: 72050792
                }
            }
        ]
    },
    {
        id: 1,
        name: "BomjCraft",
        transactions: [
            {
                transaction: "TAW6JqZoi4N...TxgcCN1wtLD",
                status: 0,
                amount: 100000,
                id: 169450164,
                date: "09.05.2025 03:31",
                crypto: {
                    key: "BTC",
                    prefix: "+",
                    value: 0.0526916,
                    estimated: 99.80
                },
                details: {
                    hash: "22c513e0e2ab566c2d95...3e87cbccb308b753fbdd7a6dd8f99ef",
                    confirmations: "64/64",
                    blocks: 72050792
                }
            },
            {
                transaction: "TAW6JqZoi4N...TxgcCN1wtLD",
                status: 1,
                amount: 200000,
                id: 169450165,
                date: "08.05.2025 03:31",
                crypto: {
                    key: "BTC",
                    prefix: "+",
                    value: 0.0526916,
                    estimated: 99.80
                },
                details: {
                    hash: "22c513e0e2ab566c2d95...3e87cbccb308b753fbdd7a6dd8f99ef",
                    confirmations: "64/64",
                    blocks: 72050792
                }
            },
            {
                transaction: "TAW6JqZoi4N...TxgcCN1wtLD",
                status: 2,
                amount: 300000,
                id: 169450166,
                date: "07.05.2025 03:31",
                crypto: {
                    key: "BTC",
                    prefix: "+",
                    value: 0.0526916,
                    estimated: 99.80
                },
                details: {
                    hash: "22c513e0e2ab566c2d95...3e87cbccb308b753fbdd7a6dd8f99ef",
                    confirmations: "64/64",
                    blocks: 72050792
                }
            }
        ]
    },
    {
        id: 2,
        name: "BomjCraft",
        transactions: [
            {
                transaction: "TAW6JqZoi4N...TxgcCN1wtLD",
                status: 0,
                amount: 100000,
                id: 169450164,
                date: "09.05.2025 03:31",
                crypto: {
                    key: "BTC",
                    prefix: "+",
                    value: 0.0526916,
                    estimated: 99.80
                },
                details: {
                    hash: "22c513e0e2ab566c2d95...3e87cbccb308b753fbdd7a6dd8f99ef",
                    confirmations: "64/64",
                    blocks: 72050792
                }
            },
            {
                transaction: "TAW6JqZoi4N...TxgcCN1wtLD",
                status: 1,
                amount: 200000,
                id: 169450165,
                date: "08.05.2025 03:31",
                crypto: {
                    key: "BTC",
                    prefix: "+",
                    value: 0.0526916,
                    estimated: 99.80
                },
                details: {
                    hash: "22c513e0e2ab566c2d95...3e87cbccb308b753fbdd7a6dd8f99ef",
                    confirmations: "64/64",
                    blocks: 72050792
                }
            },
            {
                transaction: "TAW6JqZoi4N...TxgcCN1wtLD",
                status: 2,
                amount: 300000,
                id: 169450166,
                date: "07.05.2025 03:31",
                crypto: {
                    key: "BTC",
                    prefix: "+",
                    value: 0.0526916,
                    estimated: 99.80
                },
                details: {
                    hash: "22c513e0e2ab566c2d95...3e87cbccb308b753fbdd7a6dd8f99ef",
                    confirmations: "64/64",
                    blocks: 72050792
                }
            }
        ]
    }
];

// Content

export default async function Transactions({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const shop = data.find(item => item.id == Number(slug));
    if (!shop) return redirect("/dashboard/shops");

    return <TransactionsComponent shop={shop} />
}