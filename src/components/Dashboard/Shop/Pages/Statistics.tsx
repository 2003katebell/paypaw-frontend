// Statistics
// Imports

"use client";

import { useState, useEffect } from "react";

// Components

import { useContextState } from "@/components/Layout";

// Charts

import ChartIncome from "@/components/Dashboard/Shop/Charts/Income";
import ChartTransactions from "@/components/Dashboard/Shop/Charts/Transactions";

// Content

// eslint-disable-next-line @typescript-eslint/no-explicit-any 
export default function Statistics({ shop }: { shop: any }) {
    // Variables

    const { lang } = useContextState();

    const [tab, setTab] = useState(0);

    const [dropdownTransactions, setDropdownTransactions] = useState(false);
    const [dropdownTransactionsValue, setDropdownTransactionsValue] = useState(0);

    const [dropdownCurrency, setDropdownCurrency] = useState(false);
    const [dropdownCurrencyValue, setDropdownCurrencyValue] = useState(0);

    // Languages

    const dropdownTransactionsLang = {
        ru: ["За квартал", "За месяц", "За год", "За все время"],
        en: ["For quarter", "For month", "For year", "All time"],
        data: ["quarter", "month", "year", "all"]
    }

    const dropdownCurrencyLang = {
        ru: ["Токены", "Стейблы"],
        en: ["Tokens", "Stablecoins"],
        data: ["tokens", "stablecoins"]
    }

    // Dropdown

    useEffect(() => {
        const setSelect = (e: Event) => {
            if (e.target instanceof Element && !e.target.closest(".dropdown")) {
                setDropdownTransactions(false);
                setDropdownCurrency(false);
            }
        }

        document.addEventListener("click", setSelect);
        return () => document.removeEventListener("click", setSelect);
    }, [setDropdownTransactions, setDropdownCurrency]);

    // Render

    return <div className="store-managment__content">
        <div className="store-managment-main">
            <div className="dynamics-receipts">
                <div className="dynamics-receipts__head">
                    <h2 className="dynamics-receipts__title title-h2">{lang == "ru" ? "Динамика поступлений" : "Income dynamics"}</h2>
                    <div className="dynamics-receipts__tabs">
                        <div className={tab == 0 ? "dynamics-receipts__tab dynamics-receipts__tab--active" : "dynamics-receipts__tab"} onClick={() => setTab(0)}>{lang == "ru" ? "День" : "Day"}</div>
                        <div className={tab == 1 ? "dynamics-receipts__tab dynamics-receipts__tab--active" : "dynamics-receipts__tab"} onClick={() => setTab(1)}>{lang == "ru" ? "Неделя" : "Week"}</div>
                        <div className={tab == 2 ? "dynamics-receipts__tab dynamics-receipts__tab--active" : "dynamics-receipts__tab"} onClick={() => setTab(2)}>{lang == "ru" ? "Месяц" : "Month"}</div>
                        <div className={tab == 3 ? "dynamics-receipts__tab dynamics-receipts__tab--active" : "dynamics-receipts__tab"} onClick={() => setTab(3)}>{lang == "ru" ? "Год" : "Year"}</div>
                        <div className="dynamics-receipts__tab" onClick={() => setTab(4)}>{lang == "ru" ? "Все время" : "All time"}</div>
                    </div>
                </div>
                <div className="dynamics-receipts__grpah">
                    <div className="dynamics-receipts__grpah-cotent">
                        <ChartIncome
                            tab={tab}
                            data={shop.charts.income}
                            lang={lang as "ru" | "en"} />
                    </div>
                </div>
            </div>
            <div className="store-managment-main__row">
                <div className="transactions">
                    <div className="transactions__head">
                        <h2 className="transactions__title title-h2">{lang == "ru" ? "Транзакции" : "Transactions"}</h2>
                        <div className="transactions__dropdown dropdown">
                            <div className="transactions__dropdown-head dropdown-head" onClick={() => setDropdownTransactions(!dropdownTransactions)}>
                                <div
                                    className="transactions__dropdown-head-cotent dropdown-head-cotent">
                                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M4.78125 1.59375C4.92215 1.59375 5.05727 1.64972 5.1569 1.74935C5.25653 1.84898 5.3125 1.9841 5.3125 2.125V3.1875H11.6875V2.125C11.6875 1.9841 11.7435 1.84898 11.8431 1.74935C11.9427 1.64972 12.0779 1.59375 12.2188 1.59375C12.3596 1.59375 12.4948 1.64972 12.5944 1.74935C12.694 1.84898 12.75 1.9841 12.75 2.125V3.1875H13.2812C13.8448 3.1875 14.3853 3.41138 14.7839 3.8099C15.1824 4.20841 15.4062 4.74891 15.4062 5.3125V13.2812C15.4062 13.8448 15.1824 14.3853 14.7839 14.7839C14.3853 15.1824 13.8448 15.4062 13.2812 15.4062H3.71875C3.15516 15.4062 2.61466 15.1824 2.21615 14.7839C1.81763 14.3853 1.59375 13.8448 1.59375 13.2812V5.3125C1.59375 4.74891 1.81763 4.20841 2.21615 3.8099C2.61466 3.41138 3.15516 3.1875 3.71875 3.1875H4.25V2.125C4.25 1.9841 4.30597 1.84898 4.4056 1.74935C4.50523 1.64972 4.64035 1.59375 4.78125 1.59375ZM14.3438 7.96875C14.3438 7.68696 14.2318 7.41671 14.0325 7.21745C13.8333 7.01819 13.563 6.90625 13.2812 6.90625H3.71875C3.43696 6.90625 3.16671 7.01819 2.96745 7.21745C2.76819 7.41671 2.65625 7.68696 2.65625 7.96875V13.2812C2.65625 13.563 2.76819 13.8333 2.96745 14.0325C3.16671 14.2318 3.43696 14.3438 3.71875 14.3438H13.2812C13.563 14.3438 13.8333 14.2318 14.0325 14.0325C14.2318 13.8333 14.3438 13.563 14.3438 13.2812V7.96875Z"
                                            fill="#0079EC"></path>
                                    </svg>
                                    <span
                                        className="transactions__dropdown-head-value dropdown-head-value">{dropdownTransactionsLang[lang as keyof typeof dropdownTransactionsLang][dropdownTransactionsValue]}</span>
                                </div>
                                <div className="dropdown-head-icon">
                                    <svg width="10" height="5" viewBox="0 0 10 5" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_1_811)">
                                            <path fillRule="evenodd" clipRule="evenodd"
                                                d="M4.70316 4.23214L2.34608 1.87506L2.93525 1.28589L4.99775 3.34839L7.06025 1.28589L7.64941 1.87506L5.29233 4.23214C5.21419 4.31025 5.10823 4.35413 4.99775 4.35413C4.88726 4.35413 4.7813 4.31025 4.70316 4.23214Z"
                                                fill="white" fillOpacity="0.5"></path>
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_1_811">
                                                <rect width="5" height="10" fill="white"
                                                    transform="translate(10) rotate(90)"></rect>
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                            <div className={dropdownTransactions ? "transactions__dropdown-content dropdown-content dropdown-content--active" : "transactions__dropdown-content dropdown-content"}>
                                <ul className="transactions__dropdown-list dropdown-list">
                                    <li className="transactions__dropdown-item dropdown-item" onClick={() => {
                                        setDropdownTransactionsValue(0);
                                        setDropdownTransactions(false);
                                    }}>{dropdownTransactionsLang[lang as keyof typeof dropdownTransactionsLang][0]}</li>

                                    <li className="transactions__dropdown-item dropdown-item" onClick={() => {
                                        setDropdownTransactionsValue(1);
                                        setDropdownTransactions(false);
                                    }}>{dropdownTransactionsLang[lang as keyof typeof dropdownTransactionsLang][1]}</li>

                                    <li className="transactions__dropdown-item dropdown-item" onClick={() => {
                                        setDropdownTransactionsValue(2);
                                        setDropdownTransactions(false);
                                    }}>{dropdownTransactionsLang[lang as keyof typeof dropdownTransactionsLang][2]}</li>

                                    <li className="transactions__dropdown-item dropdown-item" onClick={() => {
                                        setDropdownTransactionsValue(3); setDropdownTransactions(false);
                                    }}>{dropdownTransactionsLang[lang as keyof typeof dropdownTransactionsLang][3]}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="transactions__graph">
                        <ChartTransactions data={shop.charts.transactions} value={dropdownTransactionsLang.data[dropdownTransactionsValue]} />
                        <dl className="transactions__graph-list">
                            <dt className="transactions__graph-name">{shop.charts.transactions[dropdownTransactionsLang.data[dropdownTransactionsValue]].total}</dt>
                            <dd className="transactions__graph-desc">{lang == "ru" ? "Всего транзакций" : "Total transactions"}</dd>
                        </dl>
                    </div>
                </div>
                <div className="currency-distr-main">
                    <div className="currency-distr-main__head">
                        <h2 className="currency-distr-main__title title-h2">{lang == "ru" ? "Валютное распределение" : "Currency distribution"}</h2>
                        <div className="currency-distr-main__dropdown dropdown">
                            <div className="currency-distr-main__dropdown-head dropdown-head" onClick={() => setDropdownCurrency(!dropdownCurrency)}>
                                <div
                                    className="currency-distr-main__dropdown-head-cotent dropdown-head-cotent">
                                    <span
                                        className="currency-distr-main__dropdown-head-value dropdown-head-value">{dropdownCurrencyLang[lang as keyof typeof dropdownCurrencyLang][dropdownCurrencyValue]}</span>
                                </div>
                                <div className="dropdown-head-icon">
                                    <svg width="10" height="5" viewBox="0 0 10 5" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_1_811)">
                                            <path fillRule="evenodd" clipRule="evenodd"
                                                d="M4.70316 4.23214L2.34608 1.87506L2.93525 1.28589L4.99775 3.34839L7.06025 1.28589L7.64941 1.87506L5.29233 4.23214C5.21419 4.31025 5.10823 4.35413 4.99775 4.35413C4.88726 4.35413 4.7813 4.31025 4.70316 4.23214Z"
                                                fill="white" fillOpacity="0.5"></path>
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_1_811">
                                                <rect width="5" height="10" fill="white"
                                                    transform="translate(10) rotate(90)"></rect>
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                            <div className={dropdownCurrency ? "currency-distr-main__dropdown-content dropdown-content dropdown-content--active" : "currency-distr-main__dropdown-content dropdown-content"}>
                                <ul className="currency-distr-main__dropdown-list dropdown-list">
                                    <li className="currency-distr-main__dropdown-item dropdown-item" onClick={() => {
                                        setDropdownCurrencyValue(0);
                                        setDropdownCurrency(false);
                                    }}>{dropdownCurrencyLang[lang as keyof typeof dropdownCurrencyLang][0]}</li>

                                    <li className="currency-distr-main__dropdown-item dropdown-item" onClick={() => {
                                        setDropdownCurrencyValue(1);
                                        setDropdownCurrency(false);
                                    }}>{dropdownCurrencyLang[lang as keyof typeof dropdownCurrencyLang][1]}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="currency-distr-main__rows">
                        {Object.entries(shop.charts.currency[dropdownCurrencyLang.data[dropdownCurrencyValue]]).map(([name, value]) => <div className="currency-distr-main__row" key={name}>
                            <div className="currency-distr-main__row-text">
                                <span className="currency-distr-main__row-valute">{name}</span>
                                <span className="currency-distr-main__row-value">{value as number}%</span>
                            </div>
                            <div className="currency-distr-main__row-progress" style={{ "--progress": `${value}%` } as React.CSSProperties}>
                            </div>
                        </div>)}
                    </div>
                </div>
            </div>
        </div>
    </div>
}