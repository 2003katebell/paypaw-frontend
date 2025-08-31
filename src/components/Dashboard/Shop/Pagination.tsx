// Pagination
// Imports

"use client";

import Link from "next/link";

// Components

import { useContextState } from "@/components/Layout";

// Content

// eslint-disable-next-line @typescript-eslint/no-explicit-any 
export default function Pagination({ shop }: { shop: any }) {
    const { lang } = useContextState();

    return <div className="pagination">
        <div className="pagination__container container">
            <div className="pagination__inner">
                <ul className="pagination__list">
                    <li className="pagination__item">
                        <Link href="/dashboard" className="pagination__item-link">{lang == "ru" ? "Дэшборд" : "Dashboard"}</Link>
                    </li>
                    <li className="pagination__item">
                        <Link href="/dashboard/shops" className="pagination__item-link">{lang == "ru" ? "Мои магазины" : "My shops"}</Link>
                    </li>
                    <li className="pagination__item">
                        <Link href={`/dashboard/shops/${shop.id}`} className="pagination__item-link">{shop.name}</Link>
                    </li>
                </ul>
            </div>
        </div>
    </div>
}