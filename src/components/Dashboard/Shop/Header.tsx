// Header
// Imports

"use client";

import { useState, useEffect } from "react";

// Components

import { useContextState } from "@/components/Layout";

// Content

// eslint-disable-next-line @typescript-eslint/no-explicit-any 
export default function Header({ shop }: { shop: any }) {
    // Variables

    const { lang } = useContextState();
    const [dropdown, setDropdown] = useState(false);

    // Dropdown

    useEffect(() => {
        const setSelect = (e: Event) => {
            if (e.target instanceof Element && !e.target.closest(".action")) setDropdown(false);
        }

        document.addEventListener("click", setSelect);
        return () => document.removeEventListener("click", setSelect);
    }, [setDropdown]);

    // Render

    return <div className="store-managment__head">
        <div className="store-managment__head-top">
            <h1 className="store-managment__title title-h1">{lang == "ru" ? "Управление магазином" : "Shop management"} {shop.name}</h1>
            <div className="store-managment__action action">
                <div className="store-managment__action-head action-head" onClick={() => setDropdown(!dropdown)}>
                    {lang == "ru" ? "Действия" : "Actions"}
                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M9.50023 4.68666C9.7018 4.68666 9.89511 4.60659 10.0376 4.46406C10.1802 4.32153 10.2602 4.12822 10.2602 3.92666C10.2602 3.72509 10.1802 3.53178 10.0376 3.38926C9.89511 3.24673 9.7018 3.16666 9.50023 3.16666C9.29867 3.16666 9.10536 3.24673 8.96283 3.38926C8.82031 3.53178 8.74023 3.72509 8.74023 3.92666C8.74023 4.12822 8.82031 4.32153 8.96283 4.46406C9.10536 4.60659 9.29867 4.68666 9.50023 4.68666ZM9.50023 10.26C9.7018 10.26 9.89511 10.1799 10.0376 10.0374C10.1802 9.89486 10.2602 9.70155 10.2602 9.49999C10.2602 9.29843 10.1802 9.10512 10.0376 8.96259C9.89511 8.82006 9.7018 8.73999 9.50023 8.73999C9.29867 8.73999 9.10536 8.82006 8.96283 8.96259C8.82031 9.10512 8.74023 9.29843 8.74023 9.49999C8.74023 9.70155 8.82031 9.89486 8.96283 10.0374C9.10536 10.1799 9.29867 10.26 9.50023 10.26ZM9.50023 15.8333C9.7018 15.8333 9.89511 15.7533 10.0376 15.6107C10.1802 15.4682 10.2602 15.2749 10.2602 15.0733C10.2602 14.8718 10.1802 14.6784 10.0376 14.5359C9.89511 14.3934 9.7018 14.3133 9.50023 14.3133C9.29867 14.3133 9.10536 14.3934 8.96283 14.5359C8.82031 14.6784 8.74023 14.8718 8.74023 15.0733C8.74023 15.2749 8.82031 15.4682 8.96283 15.6107C9.10536 15.7533 9.29867 15.8333 9.50023 15.8333Z"
                            stroke="white" strokeWidth="1.1875" strokeLinecap="round"
                            strokeLinejoin="round" />
                    </svg>
                </div>
                <div className={dropdown ? "store-managment__action-cotent action-cotent dropdown-content--active" : "store-managment__action-cotent action-cotent"}>
                    <ul className="store-managment__action-list action-list">
                        <li className="store-managment__action-item action-item">
                            <span className="store-managment__action-item-link action-item-link" onClick={() => setDropdown(false)}>{lang == "ru" ? "Действия" : "Actions"}</span>
                        </li>
                        <li className="store-managment__action-item action-item">
                            <span className="store-managment__action-item-link action-item-link" onClick={() => setDropdown(false)}>{lang == "ru" ? "Действия 2" : "Actions 2"}</span>
                        </li>
                        <li className="store-managment__action-item action-item">
                            <span className="store-managment__action-item-link action-item-link" onClick={() => setDropdown(false)}>{lang == "ru" ? "Действия 3" : "Actions 3"}</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div className="store-managment__main">
            <div className="store-managment__cards">
                <div className="store-managment__card">
                    <div className="store-managment__card-head">
                        <span className="store-managment__card-name">{lang == "ru" ? "Доход за сегодня" : "Today's income"}</span>
                        <span className={`store-managment__card-percent ${shop.charts.income.percent.includes("+") && !shop.charts.income.percent.includes("0.")
                            ? "card-percent-incr"
                            : shop.charts.income.percent.includes("-") && !shop.charts.income.percent.includes("0.")
                                ? "card-percent-decr"
                                : "card-percent-conversion"}`}>{shop.charts.income.percent}%</span>
                    </div>
                    <div className="store-managment__card-row">
                        <svg width="38" height="38" viewBox="0 0 38 38" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <rect width="38" height="38" rx="19" fill="#0079EC" />
                            <path
                                d="M19 22.6667C18.4958 22.6667 18.0644 22.4873 17.7057 22.1286C17.3469 21.7699 17.1673 21.3381 17.1667 20.8333C17.1661 20.3286 17.3457 19.8971 17.7057 19.539C18.0656 19.1809 18.4971 19.0012 19 19C19.5029 18.9988 19.9347 19.1784 20.2952 19.539C20.6558 19.8996 20.8352 20.331 20.8333 20.8333C20.8315 21.3357 20.6521 21.7674 20.2952 22.1286C19.9384 22.4897 19.5066 22.6691 19 22.6667ZM14.7604 14.4167H23.2396L24.4083 12.0792C24.5611 11.7736 24.5495 11.4757 24.3735 11.1854C24.1975 10.8951 23.9341 10.75 23.5833 10.75H14.4167C14.0653 10.75 13.8019 10.8951 13.6265 11.1854C13.4511 11.4757 13.4395 11.7736 13.5917 12.0792L14.7604 14.4167ZM15.7 27.25H22.3C23.675 27.25 24.8438 26.7727 25.8062 25.8182C26.7687 24.8636 27.25 23.6909 27.25 22.3C27.25 21.7194 27.1507 21.1542 26.9521 20.6042C26.7535 20.0542 26.4708 19.5576 26.1042 19.1146L23.7208 16.25H14.2792L11.8958 19.1146C11.5292 19.5576 11.2465 20.0542 11.0479 20.6042C10.8493 21.1542 10.75 21.7194 10.75 22.3C10.75 23.6903 11.2276 24.863 12.1828 25.8182C13.1379 26.7733 14.3103 27.2506 15.7 27.25Z"
                                fill="white" />
                        </svg>
                        <span className="store-managment__card-value">${shop.charts.income.value}</span>
                    </div>
                </div>
                <div className="store-managment__card">
                    <div className="store-managment__card-head">
                        <span className="store-managment__card-name">{lang == "ru" ? "Средний чек" : "Average check"}</span>
                        <span className={`store-managment__card-percent ${shop.charts.receipt.percent.includes("+") && !shop.charts.receipt.percent.includes("0.")
                            ? "card-percent-incr"
                            : shop.charts.receipt.percent.includes("-") && !shop.charts.receipt.percent.includes("0.")
                                ? "card-percent-decr"
                                : "card-percent-conversion"}`}>{shop.charts.receipt.percent}%</span>
                    </div>
                    <div className="store-managment__card-row">
                        <svg width="38" height="38" viewBox="0 0 38 38" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <rect width="38" height="38" rx="19" fill="#0079EC" />
                            <path
                                d="M23.5827 9.83337C24.312 9.83337 25.0115 10.1231 25.5272 10.6388C26.043 11.1546 26.3327 11.854 26.3327 12.5834V27.25C26.3327 27.416 26.2877 27.5788 26.2024 27.7212C26.1171 27.8636 25.9948 27.9801 25.8485 28.0584C25.7021 28.1367 25.5373 28.1738 25.3715 28.1658C25.2058 28.1577 25.0453 28.1048 24.9073 28.0127L22.7824 26.5965L21.4808 27.8981C21.3229 28.056 21.1129 28.1508 20.8901 28.1648C20.6674 28.1788 20.4471 28.111 20.2708 27.9742L20.1846 27.8981L18.9993 26.7138L17.8141 27.8981C17.6563 28.056 17.4462 28.1508 17.2235 28.1648C17.0007 28.1788 16.7805 28.111 16.6041 27.9742L16.5179 27.8981L15.2153 26.5965L13.0914 28.0127L13.074 28.0237L13.0245 28.0512L12.9988 28.0668L12.9493 28.0879L12.9035 28.109L12.8586 28.1227L12.8036 28.1401L12.7559 28.1484L12.7037 28.1585L12.6267 28.164L12.6028 28.1667H12.5827L12.5378 28.164H12.502L12.4901 28.1612H12.4754L12.4378 28.1539L12.403 28.1493L12.3893 28.1447L12.3728 28.1429L12.3416 28.1328L12.3049 28.1236L12.2875 28.1172L12.2738 28.1135L12.2472 28.1016L12.2105 28.0879L12.1913 28.0778L12.1793 28.0732L12.1537 28.0585L12.1207 28.042L12.1078 28.0329L12.0913 28.0237L12.0565 27.999L12.0363 27.9861L12.0272 27.9779L12.0088 27.965L11.9676 27.9275L11.9566 27.9201L11.9346 27.8981L11.9025 27.8624L11.8842 27.844L11.8778 27.834L11.8677 27.823L11.8383 27.7817L11.82 27.7588L11.809 27.7414L11.7815 27.6919L11.7659 27.6662L11.7448 27.6167L11.7238 27.5709C11.7115 27.5385 11.7011 27.5054 11.6926 27.4719L11.6834 27.4196L11.6743 27.371L11.666 27.25V12.5834C11.666 11.854 11.9557 11.1546 12.4715 10.6388C12.9872 10.1231 13.6867 9.83337 14.416 9.83337H23.5827ZM21.7493 20.8334H19.916C19.6729 20.8334 19.4397 20.93 19.2678 21.1019C19.0959 21.2738 18.9993 21.5069 18.9993 21.75C18.9993 21.9932 19.0959 22.2263 19.2678 22.3982C19.4397 22.5701 19.6729 22.6667 19.916 22.6667H21.7493C21.9925 22.6667 22.2256 22.5701 22.3975 22.3982C22.5694 22.2263 22.666 21.9932 22.666 21.75C22.666 21.5069 22.5694 21.2738 22.3975 21.1019C22.2256 20.93 21.9925 20.8334 21.7493 20.8334ZM21.7493 17.1667H16.2493C16.0062 17.1667 15.7731 17.2633 15.6012 17.4352C15.4293 17.6071 15.3327 17.8403 15.3327 18.0834C15.3327 18.3265 15.4293 18.5596 15.6012 18.7316C15.7731 18.9035 16.0062 19 16.2493 19H21.7493C21.9925 19 22.2256 18.9035 22.3975 18.7316C22.5694 18.5596 22.666 18.3265 22.666 18.0834C22.666 17.8403 22.5694 17.6071 22.3975 17.4352C22.2256 17.2633 21.9925 17.1667 21.7493 17.1667ZM21.7493 13.5H16.2493C16.0062 13.5 15.7731 13.5966 15.6012 13.7685C15.4293 13.9404 15.3327 14.1736 15.3327 14.4167C15.3327 14.6598 15.4293 14.893 15.6012 15.0649C15.7731 15.2368 16.0062 15.3334 16.2493 15.3334H21.7493C21.9925 15.3334 22.2256 15.2368 22.3975 15.0649C22.5694 14.893 22.666 14.6598 22.666 14.4167C22.666 14.1736 22.5694 13.9404 22.3975 13.7685C22.2256 13.5966 21.9925 13.5 21.7493 13.5Z"
                                fill="white" />
                        </svg>
                        <span className="store-managment__card-value">${shop.charts.receipt.value}</span>
                    </div>
                </div>
                <div className="store-managment__card">
                    <div className="store-managment__card-head">
                        <span className="store-managment__card-name">{lang == "ru" ? "Платежей сегодня" : "Payments today"}</span>
                        <span className={`store-managment__card-percent ${shop.charts.payments.percent.includes("+") && !shop.charts.payments.percent.includes("0.")
                            ? "card-percent-incr"
                            : shop.charts.payments.percent.includes("-") && !shop.charts.payments.percent.includes("0.")
                                ? "card-percent-decr"
                                : "card-percent-conversion"}`}>{shop.charts.payments.percent}%</span>
                    </div>
                    <div className="store-managment__card-row">
                        <svg width="38" height="38" viewBox="0 0 38 38" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <rect width="38" height="38" rx="19" fill="#0079EC" />
                            <path fillRule="evenodd" clipRule="evenodd"
                                d="M21.0632 10.2917C21.0632 10.2309 21.039 10.1726 20.996 10.1296C20.9531 10.0866 20.8948 10.0625 20.834 10.0625H14.4173C13.7488 10.0625 13.1076 10.3281 12.6348 10.8008C12.1621 11.2736 11.8965 11.9148 11.8965 12.5833V25.4167C11.8965 26.0852 12.1621 26.7264 12.6348 27.1992C13.1076 27.6719 13.7488 27.9375 14.4173 27.9375H23.584C24.2526 27.9375 24.8937 27.6719 25.3665 27.1992C25.8392 26.7264 26.1048 26.0852 26.1048 25.4167V16.3848C26.1048 16.324 26.0807 16.2657 26.0377 16.2227C25.9947 16.1797 25.9364 16.1556 25.8757 16.1556H21.7507C21.5683 16.1556 21.3934 16.0832 21.2645 15.9542C21.1356 15.8253 21.0632 15.6504 21.0632 15.4681V10.2917ZM21.7507 19.2292C21.933 19.2292 22.1079 19.3016 22.2368 19.4305C22.3657 19.5595 22.4382 19.7343 22.4382 19.9167C22.4382 20.099 22.3657 20.2739 22.2368 20.4028C22.1079 20.5317 21.933 20.6042 21.7507 20.6042H16.2507C16.0683 20.6042 15.8934 20.5317 15.7645 20.4028C15.6356 20.2739 15.5632 20.099 15.5632 19.9167C15.5632 19.7343 15.6356 19.5595 15.7645 19.4305C15.8934 19.3016 16.0683 19.2292 16.2507 19.2292H21.7507ZM21.7507 22.8958C21.933 22.8958 22.1079 22.9683 22.2368 23.0972C22.3657 23.2261 22.4382 23.401 22.4382 23.5833C22.4382 23.7657 22.3657 23.9405 22.2368 24.0695C22.1079 24.1984 21.933 24.2708 21.7507 24.2708H16.2507C16.0683 24.2708 15.8934 24.1984 15.7645 24.0695C15.6356 23.9405 15.5632 23.7657 15.5632 23.5833C15.5632 23.401 15.6356 23.2261 15.7645 23.0972C15.8934 22.9683 16.0683 22.8958 16.2507 22.8958H21.7507Z"
                                fill="white" />
                            <path
                                d="M22.4375 10.5886C22.4375 10.42 22.6144 10.3127 22.7455 10.4181C22.8567 10.508 22.9554 10.6125 23.0416 10.7316L25.8035 14.5789C25.8658 14.6669 25.798 14.7806 25.6898 14.7806H22.6667C22.6059 14.7806 22.5476 14.7564 22.5046 14.7134C22.4616 14.6705 22.4375 14.6122 22.4375 14.5514V10.5886Z"
                                fill="white" />
                        </svg>
                        <span className="store-managment__card-value">{shop.charts.payments.value}</span>
                    </div>
                </div>
                <div className="store-managment__card">
                    <div className="store-managment__card-head">
                        <span className="store-managment__card-name">{lang == "ru" ? "Конверсия" : "Conversion"}</span>
                        <span
                            className={`store-managment__card-percent ${shop.charts.conversion.percent.includes("+") && !shop.charts.conversion.percent.includes("0.")
                                ? "card-percent-incr"
                                : shop.charts.conversion.percent.includes("-") && !shop.charts.conversion.percent.includes("0.")
                                    ? "card-percent-decr"
                                    : "card-percent-conversion"}`}>{shop.charts.conversion.percent}%</span>
                    </div>
                    <div className="store-managment__card-row">
                        <svg width="38" height="38" viewBox="0 0 38 38" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <rect width="38" height="38" rx="19" fill="#0079EC" />
                            <path
                                d="M26.334 19C26.1136 19.0015 25.8953 19.0428 25.6896 19.1219L23.4914 17.3225C23.5455 17.1263 23.584 16.9228 23.584 16.7083C23.584 15.4378 22.5628 14.4166 21.2923 14.4166C20.0218 14.4166 19.0007 15.4378 19.0007 16.7083C19.0007 17.0713 19.0923 17.4095 19.2408 17.7139L16.5742 20.8654C16.4675 20.8451 16.3592 20.8344 16.2507 20.8333C16.0866 20.8333 15.9317 20.8608 15.7813 20.9011L13.4319 18.5517C13.4732 18.4023 13.5007 18.2474 13.5007 18.0833C13.5007 17.0676 12.683 16.25 11.6673 16.25C10.6517 16.25 9.83398 17.0676 9.83398 18.0833C9.83398 19.099 10.6517 19.9166 11.6673 19.9166C11.8314 19.9166 11.9863 19.8891 12.1367 19.8488L14.4861 22.1982C14.443 22.3507 14.4199 22.5082 14.4173 22.6666C14.4173 23.6823 15.235 24.5 16.2507 24.5C17.2663 24.5 18.084 23.6823 18.084 22.6666C18.084 22.4494 18.04 22.245 17.9712 22.0515L20.6415 18.8964C20.8496 18.9569 21.065 19 21.2923 19C21.654 18.9973 22.0099 18.909 22.3309 18.7424L24.53 20.5418C24.5124 20.638 24.5026 20.7355 24.5007 20.8333C24.5007 21.849 25.3183 22.6666 26.334 22.6666C27.3497 22.6666 28.1673 21.849 28.1673 20.8333C28.1673 19.8176 27.3497 19 26.334 19Z"
                                fill="white" />
                        </svg>
                        <span className="store-managment__card-value">{shop.charts.conversion.value}%</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
}