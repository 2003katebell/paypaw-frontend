// Dashboard
// Imports

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

// Components

import { useContextState } from "@/components/Layout";

// Charts

import ChartIncome from "@/components/Dashboard/Charts/Income";
import ChartDistribution from "@/components/Dashboard/Charts/Distribution";
import ChartTransactions from "@/components/Dashboard/Charts/Transactions";

// Data

const data = {
    Wallet: {
        balance: 235417.50,
        balanceUsdt: 236105.93,
        profit: "+3.2",
        income: 35198.22,
        incomeProfit: "+7.8",
        averageCheck: 28.99,
        averageCheckProfit: "+15.8"
    },
    Merchants: [
        {
            avatar: "/Images/merchants/1.png",
            name: "shop.lastcraft.net",
            status: 1,
            value: 0.00
        },
        {
            avatar: "/Images/merchants/2.png",
            name: "cryptomus.io",
            status: 0,
            value: 54010.00
        },
        {
            avatar: "/Images/merchants/3.png",
            name: "apple.net",
            status: 2,
            value: 0.00
        },
        {
            avatar: "/Images/merchants/4.png",
            name: "xiaomi.cn",
            status: 0,
            value: 15830.00
        },
        {
            avatar: "/Images/merchants/5.png",
            name: "genshin-impact.com",
            status: 0,
            value: 89380.00
        },
    ],
    History: [
        {
            summ: 10000,
            date: "2025-05-10T12:53:00",
            address: "TAW6J************N1wtLD",
            link: "https://tronscan.org/#/transaction/0x1234567890123456789012345678901234567890",
            status: 1,
            confirmations: "11/64"
        },
        {
            summ: 7777.77,
            date: "2025-05-10T12:53:00",
            address: "TAW6J************N1wtLD",
            link: "https://tronscan.org/#/transaction/0x1234567890123456789012345678901234567890",
            status: 0,
            confirmations: "64/64"
        },
        {
            summ: 7777.77,
            date: "2025-05-10T12:53:00",
            address: "TAW6J************N1wtLD",
            link: "https://tronscan.org/#/transaction/0x1234567890123456789012345678901234567890",
            status: 2,
            confirmations: "64/64"
        }
    ],
    Charts: {
        income: {
            day: [
                {
                    time: "03:00",
                    value: 600
                },
                {
                    time: "06:00",
                    value: 900
                },
                {
                    time: "09:00",
                    value: 500
                },
                {
                    time: "12:00",
                    value: 1200
                },
                {
                    time: "15:00",
                    value: 900
                },
                {
                    time: "18:00",
                    value: 1000
                },
                {
                    time: "21:00",
                    value: 1100
                },
                {
                    time: "00:00",
                    value: 1500
                }
            ],
            week: [
                {
                    time: "01.01.2025",
                    value: 7000
                },
                {
                    time: "2.01.2025",
                    value: 9000
                },
                {
                    time: "3.01.2025",
                    value: 8000
                },
                {
                    time: "4.01.2025",
                    value: 10000
                },
                {
                    time: "5.01.2025",
                    value: 14000
                },
                {
                    time: "6.02.2025",
                    value: 10000
                },
                {
                    time: "7.02.2025",
                    value: 12000
                },
                {
                    time: "8.02.2025",
                    value: 15000
                }
            ],
            month: [
                {
                    time: "01.01.2025",
                    value: 17000
                },
                {
                    time: "02.01.2025",
                    value: 19000
                },
                {
                    time: "03.01.2025",
                    value: 18000
                },
                {
                    time: "04.01.2025",
                    value: 20000
                },
                {
                    time: "05.01.2025",
                    value: 34000
                },
                {
                    time: "06.01.2025",
                    value: 20000
                },
                {
                    time: "07.01.2025",
                    value: 32000
                },
                {
                    time: "08.01.2025",
                    value: 25000
                },
                {
                    time: "09.01.2025",
                    value: 25000
                },
                {
                    time: "10.01.2025",
                    value: 25000
                },
                {
                    time: "11.01.2025",
                    value: 22000
                },
                {
                    time: "12.01.2025",
                    value: 27000
                },
                {
                    time: "13.01.2025",
                    value: 28000
                },
                {
                    time: "14.01.2025",
                    value: 25000
                },
                {
                    time: "15.01.2025",
                    value: 21000
                },
                {
                    time: "16.01.2025",
                    value: 30000
                },
                {
                    time: "17.01.2025",
                    value: 31000
                },
                {
                    time: "18.01.2025",
                    value: 29000
                },
                {
                    time: "19.01.2025",
                    value: 25000
                },
                {
                    time: "20.01.2025",
                    value: 29000
                },
                {
                    time: "21.01.2025",
                    value: 27000
                },
                {
                    time: "22.01.2025",
                    value: 28000
                },
                {
                    time: "23.01.2025",
                    value: 35000
                },
                {
                    time: "24.01.2025",
                    value: 36000
                },
                {
                    time: "25.01.2025",
                    value: 39000
                },
                {
                    time: "26.01.2025",
                    value: 40000
                },
                {
                    time: "27.01.2025",
                    value: 35000
                },
                {
                    time: "28.01.2025",
                    value: 40000
                },
                {
                    time: "29.01.2025",
                    value: 50000
                },
                {
                    time: "30.01.2025",
                    value: 45000
                }
            ],
            year: [
                {
                    time: "01.01.2025",
                    value: 100000
                },
                {
                    time: "01.02.2025",
                    value: 150000
                },
                {
                    time: "01.03.2025",
                    value: 120000
                },
                {
                    time: "01.04.2025",
                    value: 130000
                },
                {
                    time: "01.05.2025",
                    value: 140000
                },
                {
                    time: "01.06.2025",
                    value: 150000
                },
                {
                    time: "01.07.2025",
                    value: 160000
                },
                {
                    time: "01.08.2025",
                    value: 170000
                },
                {
                    time: "01.09.2025",
                    value: 180000
                },
                {
                    time: "01.10.2025",
                    value: 150000
                },
                {
                    time: "01.11.2025",
                    value: 160000
                },
                {
                    time: "01.12.2025",
                    value: 180000
                }
            ],
            all: [
                {
                    time: "2024",
                    value: 100000
                },
                {
                    time: "2025",
                    value: 150000
                }
            ]
        },
        distribution: {
            day: [
                {
                    name: "SOL",
                    value: 15000
                },
                {
                    name: "USDT",
                    value: 2000
                },
                {
                    name: "XMR",
                    value: 100
                },
                {
                    name: "LTC",
                    value: 5000
                },
                {
                    name: "BTC",
                    value: 4500
                },
                {
                    name: "ETH",
                    value: 1000
                },
                {
                    name: "USDC",
                    value: 1000
                }
            ],
            week: [
                {
                    name: "SOL",
                    value: 12500
                },
                {
                    name: "USDT",
                    value: 6000
                },
                {
                    name: "XMR",
                    value: 300
                },
                {
                    name: "LTC",
                    value: 4000
                },
                {
                    name: "BTC",
                    value: 3500
                },
                {
                    name: "ETH",
                    value: 2500
                },
                {
                    name: "USDC",
                    value: 1500
                }
            ],
            month: [
                {
                    name: "SOL",
                    value: 45000
                },
                {
                    name: "USDT",
                    value: 5000
                },
                {
                    name: "XMR",
                    value: 700
                },
                {
                    name: "LTC",
                    value: 8000
                },
                {
                    name: "BTC",
                    value: 3500
                },
                {
                    name: "ETH",
                    value: 5000
                },
                {
                    name: "USDC",
                    value: 7000
                }
            ],
            year: [
                {
                    name: "SOL",
                    value: 55000
                },
                {
                    name: "USDT",
                    value: 4000
                },
                {
                    name: "XMR",
                    value: 300
                },
                {
                    name: "LTC",
                    value: 4000
                },
                {
                    name: "BTC",
                    value: 6500
                },
                {
                    name: "ETH",
                    value: 2000
                },
                {
                    name: "USDC",
                    value: 2000
                }
            ],
            all: [
                {
                    name: "SOL",
                    value: 55000
                },
                {
                    name: "USDT",
                    value: 8000
                },
                {
                    name: "XMR",
                    value: 700
                },
                {
                    name: "LTC",
                    value: 10000
                },
                {
                    name: "BTC",
                    value: 3500
                },
                {
                    name: "ETH",
                    value: 3000
                },
                {
                    name: "USDC",
                    value: 2000
                }
            ]
        },
        transactions: {
            quarter: {
                total: 150000,
                tokens: 50000,
                stablecoins: 100000
            },
            month: {
                total: 75000,
                tokens: 25000,
                stablecoins: 50000
            },
            year: {
                total: 400000,
                tokens: 20000,
                stablecoins: 20000
            },
            all: {
                total: 500000,
                tokens: 250000,
                stablecoins: 250000
            }
        }
    }
}

const networks = [
    {
        name: "Tron (TRC-20)",
        fee: 1.2
    },
    {
        name: "BNB (BEP-20)",
        fee: 0.5
    },
    {
        name: "Ethereum (ERC-20)",
        fee: 2
    }
];

// Content

export default function Dashboard() {
    // Variables

    const { lang } = useContextState();

    const [tab, setTab] = useState(0);
    const [tabCurrency, setTabCurrency] = useState(0);

    const [dropdownTransactions, setDropdownTransactions] = useState(false);
    const [dropdownTransactionsValue, setDropdownTransactionsValue] = useState(0);

    const [modalWithdrawalNetwork, setModalWithdrawalNetwork] = useState(false);
    const [modalWithdrawalNetworkValue, setModalWithdrawalNetworkValue] = useState(0);

    // Modals

    const [modalWithdrawal, setModalWithdrawal] = useState(false);
    const [modalWithdrawalSuccess, setModalWithdrawalSuccess] = useState(false);
    const [modalWithdrawalHistory, setModalWithdrawalHistory] = useState(false);

    // Languages

    const dropdownTransactionsLang = {
        ru: ["За квартал", "За месяц", "За год", "За все время"],
        en: ["For quarter", "For month", "For year", "All time"],
        data: ["quarter", "month", "year", "all"]
    }

    // Scroll

    useEffect(() => {
        if (modalWithdrawal || modalWithdrawalSuccess || modalWithdrawalHistory) document.body.style.overflow = "hidden";
        else document.body.style.overflow = "visible";
    }, [modalWithdrawal, modalWithdrawalSuccess, modalWithdrawalHistory]);

    // Dropdown

    useEffect(() => {
        const setSelect = (e: Event) => {
            if (e.target instanceof Element && !e.target.closest(".dropdown")) {
                setDropdownTransactions(false);
                setModalWithdrawalNetwork(false);
            }
        }

        document.addEventListener("click", setSelect);
        return () => document.removeEventListener("click", setSelect);
    }, [setDropdownTransactions, setModalWithdrawalNetwork]);

    // Render

    return <>
        <main className="main main-padd">
            <div className="pagination">
                <div className="pagination__container container">
                    <div className="pagination__inner">
                        <ul className="pagination__list">
                            <li className="pagination__item">
                                <Link href="/dashboard" className="pagination__item-link">{lang == "ru" ? "Личный кабинет" : "Personal account"}</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <section className="page__dashboard">
                <div className="dashboard__container container">
                    <div className="dashboard__inner">
                        <h1 className="dashboard__title title-h1">{lang == "ru" ? "Дэшборд" : "Dashboard"}</h1>
                        <div className="dashboard__head">
                            <div className="dashboard__wallet">
                                <div className="dashboard__wallet-top">
                                    <span className="dashboard__wallet-text">{lang == "ru" ? "Мой кошелек" : "My wallet"}</span>
                                    <div className="dashboard__wallet-balance">
                                        <div className="dashboard__wallet-balance-box">
                                            <span className="dashboard__wallet-balance-value">{data.Wallet.balance}</span> <span
                                                className="dashboard__wallet-balance-value-sp">USDT</span>
                                        </div>
                                        <span className="dashboard__wallet-balance-value-dl">~ ${data.Wallet.balanceUsdt}</span>
                                    </div>
                                    <div className="dashboard__wallet-profit">
                                        <span
                                            className="dashboard__wallet-profit-percent"
                                            style={{
                                                color: data.Wallet.profit.includes("+") && !data.Wallet.profit.includes("0.")
                                                    ? "#92ec00"
                                                    : data.Wallet.profit.includes("-") && !data.Wallet.profit.includes("0.")
                                                        ? "#ec0000"
                                                        : "#ebebeb",
                                                backgroundColor: data.Wallet.profit.includes("+") && !data.Wallet.profit.includes("0.")
                                                    ? "rgba(146, 236, 0, .1)"
                                                    : data.Wallet.profit.includes("-") && !data.Wallet.profit.includes("0.")
                                                        ? "rgba(236, 0, 0, .1)"
                                                        : "rgba(235, 235, 235, .1)"
                                            }}>{data.Wallet.profit}%</span>
                                        <span className="dashboard__wallet-profit-text">{lang == "ru" ? "прирост прибыль за месяц" : "profit growth for the month"}</span>
                                    </div>
                                </div>
                                <div className="dashboard__wallet-bottom">
                                    <button
                                        type="button"
                                        onClick={() => setModalWithdrawal(true)}
                                        className="dashboard__wallet-btn dashboard__wallet-btn-withdrawal btn-main">
                                        {lang == "ru" ? "Вывести средства" : "Withdraw funds"}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setModalWithdrawalHistory(true)}
                                        className="dashboard__wallet-btn dashboard__wallet-btn-history btn-black">
                                        {lang == "ru" ? "История выводов" : "Withdrawal history"}
                                    </button>
                                </div>
                            </div>
                            <div className="dashboard__head-cards">
                                <div className="dashboard__head-card dashboard__head-card-income">
                                    <div className="dashboard__head-card-top">
                                        <div className="dashboard__head-card-icon">
                                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <rect width="48" height="48" rx="24" fill="white" />
                                                <path
                                                    d="M24.0002 28.6315C23.3633 28.6315 22.8183 28.405 22.3652 27.9519C21.9121 27.4987 21.6851 26.9534 21.6844 26.3158C21.6836 25.6781 21.9105 25.1332 22.3652 24.6808C22.8199 24.2285 23.3649 24.0015 24.0002 24C24.6355 23.9984 25.1808 24.2254 25.6363 24.6808C26.0917 25.1363 26.3183 25.6812 26.3159 26.3158C26.3136 26.9503 26.0871 27.4957 25.6363 27.9519C25.1855 28.4081 24.6401 28.6346 24.0002 28.6315ZM18.6449 18.2105H29.3554L30.8317 15.2579C31.0247 14.8719 31.01 14.4956 30.7877 14.1289C30.5654 13.7623 30.2327 13.5789 29.7896 13.5789H18.2107C17.7668 13.5789 17.4341 13.7623 17.2126 14.1289C16.991 14.4956 16.9764 14.8719 17.1686 15.2579L18.6449 18.2105ZM19.8317 34.421H28.1686C29.9054 34.421 31.3817 33.8181 32.5975 32.6124C33.8133 31.4066 34.4212 29.9253 34.4212 28.1684C34.4212 27.4351 34.2958 26.721 34.0449 26.0263C33.794 25.3315 33.437 24.7044 32.9738 24.1447L29.9633 20.5263H18.037L15.0265 24.1447C14.5633 24.7044 14.2063 25.3315 13.9554 26.0263C13.7045 26.721 13.5791 27.4351 13.5791 28.1684C13.5791 29.9245 14.1824 31.4059 15.3889 32.6124C16.5954 33.8189 18.0764 34.4218 19.8317 34.421Z"
                                                    fill="#0079EC" />
                                            </svg>
                                        </div>
                                        <span className="dashboard__head-card-text">{lang == "ru" ? "Доход за месяц" : "Income for the month"}</span>
                                    </div>
                                    <div className="dashboard__head-card-bottom">
                                        <span className="dashboard__head-card-value">${data.Wallet.income}</span>
                                        <div className="dashboard__head-card-profit">
                                            <span
                                                className="dashboard__head-card-profit-precent"
                                                style={{
                                                    color: data.Wallet.profit.includes("+") && !data.Wallet.profit.includes("0.")
                                                        ? "#92ec00"
                                                        : data.Wallet.profit.includes("-") && !data.Wallet.profit.includes("0.")
                                                            ? "#ec0000"
                                                            : "#ebebeb",
                                                    backgroundColor: data.Wallet.profit.includes("+") && !data.Wallet.profit.includes("0.")
                                                        ? "rgba(146, 236, 0, .1)"
                                                        : data.Wallet.profit.includes("-") && !data.Wallet.profit.includes("0.")
                                                            ? "rgba(236, 0, 0, .1)"
                                                            : "rgba(235, 235, 235, .1)"
                                                }}>{data.Wallet.incomeProfit}%</span>
                                            <span className="dashboard__head-card-profit-text">{lang == "ru" ? "прирост за месяц" : "profit growth for the month"}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="dashboard__head-card dashboard__head-card-check">
                                    <div className="dashboard__head-card-top">
                                        <div className="dashboard__head-card-icon">
                                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <rect width="48" height="48" rx="24" fill="#0079EC" />
                                                <path
                                                    d="M29.6764 12.315C30.5974 12.315 31.4806 12.6809 32.1318 13.3321C32.7831 13.9833 33.1489 14.8666 33.1489 15.7875V34.3075C33.1489 34.5171 33.0921 34.7227 32.9844 34.9025C32.8767 35.0823 32.7222 35.2294 32.5375 35.3283C32.3527 35.4272 32.1446 35.474 31.9352 35.4638C31.7259 35.4537 31.5233 35.3869 31.349 35.2706L28.6659 33.4822L27.0223 35.1259C26.8229 35.3252 26.5578 35.4449 26.2765 35.4626C25.9952 35.4803 25.7171 35.3947 25.4944 35.222L25.3856 35.1259L23.8889 33.6304L22.3923 35.1259C22.1929 35.3252 21.9278 35.4449 21.6465 35.4626C21.3652 35.4803 21.0871 35.3947 20.8644 35.222L20.7556 35.1259L19.1107 33.4822L16.4288 35.2706L16.4068 35.2845L16.3443 35.3192L16.3119 35.3389L16.2494 35.3655L16.1915 35.3921L16.1348 35.4095L16.0654 35.4315L16.0052 35.4419L15.9392 35.4546L15.842 35.4616L15.8119 35.465H15.7864L15.7297 35.4616H15.6845L15.6695 35.4581H15.651L15.6035 35.4488L15.5595 35.443L15.5422 35.4373L15.5213 35.4349L15.482 35.4222L15.4357 35.4106L15.4137 35.4025L15.3963 35.3979L15.3628 35.3829L15.3165 35.3655L15.2922 35.3528L15.2771 35.347L15.2447 35.3284L15.203 35.3076L15.1868 35.296L15.166 35.2845L15.122 35.2532L15.0965 35.237L15.085 35.2266L15.0618 35.2104L15.0097 35.1629L14.9958 35.1537L14.9681 35.1259L14.9275 35.0807L14.9044 35.0576L14.8963 35.0449L14.8836 35.031L14.8465 34.9789L14.8234 34.9499L14.8095 34.928L14.7748 34.8654L14.7551 34.833L14.7285 34.7705L14.7018 34.7127C14.6864 34.6718 14.6732 34.63 14.6625 34.5876L14.6509 34.5217L14.6393 34.4603L14.6289 34.3075V15.7875C14.6289 14.8666 14.9948 13.9833 15.646 13.3321C16.2972 12.6809 17.1804 12.315 18.1014 12.315H29.6764ZM27.3614 26.205H25.0464C24.7394 26.205 24.445 26.327 24.2279 26.5441C24.0109 26.7611 23.8889 27.0555 23.8889 27.3625C23.8889 27.6695 24.0109 27.9639 24.2279 28.181C24.445 28.3981 24.7394 28.52 25.0464 28.52H27.3614C27.6684 28.52 27.9628 28.3981 28.1799 28.181C28.397 27.9639 28.5189 27.6695 28.5189 27.3625C28.5189 27.0555 28.397 26.7611 28.1799 26.5441C27.9628 26.327 27.6684 26.205 27.3614 26.205ZM27.3614 21.575H20.4164C20.1094 21.575 19.815 21.697 19.5979 21.9141C19.3809 22.1311 19.2589 22.4255 19.2589 22.7325C19.2589 23.0395 19.3809 23.3339 19.5979 23.551C19.815 23.7681 20.1094 23.89 20.4164 23.89H27.3614C27.6684 23.89 27.9628 23.7681 28.1799 23.551C28.397 23.3339 28.5189 23.0395 28.5189 22.7325C28.5189 22.4255 28.397 22.1311 28.1799 21.9141C27.9628 21.697 27.6684 21.575 27.3614 21.575ZM27.3614 16.945H20.4164C20.1094 16.945 19.815 17.067 19.5979 17.2841C19.3809 17.5011 19.2589 17.7955 19.2589 18.1025C19.2589 18.4095 19.3809 18.7039 19.5979 18.921C19.815 19.1381 20.1094 19.26 20.4164 19.26H27.3614C27.6684 19.26 27.9628 19.1381 28.1799 18.921C28.397 18.7039 28.5189 18.4095 28.5189 18.1025C28.5189 17.7955 28.397 17.5011 28.1799 17.2841C27.9628 17.067 27.6684 16.945 27.3614 16.945Z"
                                                    fill="white" />
                                            </svg>
                                        </div>
                                        <span className="dashboard__head-card-text">{lang == "ru" ? "Средний чек" : "Average check"}</span>
                                    </div>
                                    <div className="dashboard__head-card-bottom">
                                        <span className="dashboard__head-card-value">${data.Wallet.averageCheck}</span>
                                        <div className="dashboard__head-card-profit">
                                            <span
                                                className="dashboard__head-card-profit-precent"
                                                style={{
                                                    color: data.Wallet.profit.includes("+") && !data.Wallet.profit.includes("0.")
                                                        ? "#92ec00"
                                                        : data.Wallet.profit.includes("-") && !data.Wallet.profit.includes("0.")
                                                            ? "#ec0000"
                                                            : "#ebebeb",
                                                    backgroundColor: data.Wallet.profit.includes("+") && !data.Wallet.profit.includes("0.")
                                                        ? "rgba(146, 236, 0, .1)"
                                                        : data.Wallet.profit.includes("-") && !data.Wallet.profit.includes("0.")
                                                            ? "rgba(236, 0, 0, .1)"
                                                            : "rgba(235, 235, 235, .1)"
                                                }}>{data.Wallet.averageCheckProfit}%</span>
                                            <span className="dashboard__head-card-profit-text">{lang == "ru" ? "прирост за месяц" : "profit growth for the month"}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="dashboard__content">
                            <div className="dashboard__content-row">
                                <div className="merchants">
                                    <h2 className="merchants__title title-h2">{lang == "ru" ? "Мои мерчанты" : "My merchants"}</h2>
                                    <div className="merchants__items">
                                        {data.Merchants.map((merchant, index) => <div className="merchants__item" key={index}>
                                            <div className="merchants__item-left">
                                                <img src={merchant.avatar} alt="img" className="merchants__item-img" />
                                                <div className="merchants__item-desc">
                                                    <span className="merchants__item-name">{merchant.name}</span>
                                                    <span className={`merchants__item-status ${merchant.status == 1 ? "active" : merchant.status == 0 ? "moder" : "rejected"}`}>
                                                        • {merchant.status == 1
                                                            ? lang == "ru" ? "Активный" : "Active"
                                                            : merchant.status == 0
                                                                ? lang == "ru" ? "На модерации" : "On moderation"
                                                                : lang == "ru" ? "Отклонен" : "Rejected"}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="merchants__item-right">
                                                <span className="merchants__item-value">${merchant.value}</span>
                                            </div>
                                        </div>)}
                                    </div>
                                </div>
                                <div className="dynamics-receipts">
                                    <div className="dynamics-receipts__head">
                                        <h2 className="dynamics-receipts__title title-h2">{lang == "ru" ? "Динамика поступлений" : "Receipts dynamics"}</h2>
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
                                                data={data.Charts.income}
                                                lang={lang as "ru" | "en"} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="dashboard__content-row">
                                <div className="currency-distribution">
                                    <div className="currency-distribution__head">
                                        <h2 className="currency-distribution__title title-h2">{lang == "ru" ? "Валютное распределение" : "Currency distribution"}</h2>
                                        <div className="currency-distribution__tabs">
                                            <div className={tabCurrency == 0 ? "currency-distribution__tab currency-distribution__tab--active" : "currency-distribution__tab"} onClick={() => setTabCurrency(0)}>{lang == "ru" ? "День" : "Day"}</div>
                                            <div className={tabCurrency == 1 ? "currency-distribution__tab currency-distribution__tab--active" : "currency-distribution__tab"} onClick={() => setTabCurrency(1)}>{lang == "ru" ? "Неделя" : "Week"}</div>
                                            <div className={tabCurrency == 2 ? "currency-distribution__tab currency-distribution__tab--active" : "currency-distribution__tab"} onClick={() => setTabCurrency(2)}>{lang == "ru" ? "Месяц" : "Month"}</div>
                                            <div className={tabCurrency == 3 ? "currency-distribution__tab currency-distribution__tab--active" : "currency-distribution__tab"} onClick={() => setTabCurrency(3)}>{lang == "ru" ? "Год" : "Year"}</div>
                                            <div className="currency-distribution__tab" onClick={() => setTabCurrency(4)}>{lang == "ru" ? "Все время" : "All time"}</div>
                                        </div>
                                    </div>
                                    <div className="currency-distribution__graph">
                                        <ChartDistribution tab={tabCurrency} data={data.Charts.distribution} />
                                    </div>
                                </div>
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
                                        <ChartTransactions data={data.Charts.transactions} value={dropdownTransactionsLang.data[dropdownTransactionsValue] as keyof typeof data.Charts.transactions} />
                                        <dl className="transactions__graph-list">
                                            <dt className="transactions__graph-name">{data.Charts.transactions[dropdownTransactionsLang.data[dropdownTransactionsValue] as keyof typeof data.Charts.transactions].total}</dt>
                                            <dd className="transactions__graph-desc">{lang == "ru" ? "Всего транзакций" : "Total transactions"}</dd>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <div className={modalWithdrawal ? "modal modal-withdrawal-funds modal--visible" : "modal modal-withdrawal-funds"}>
            <div className="modal__window">
                <button className="modal__btn-close" type="button" onClick={() => setModalWithdrawal(false)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
                            fill="white" fillOpacity="0.35" />
                    </svg>
                </button>
                <h3 className="modal__title">{lang == "ru" ? "Вывод средств" : "Withdrawal of funds"}</h3>
                <form action="#" className="modal-form">
                    <label className="modal-form__label">
                        <span className="modal-form__name">{lang == "ru" ? "Токен" : "Token"}</span>
                        <div className="modal-form__row">
                            <div className="modal-form__row-left">
                                <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_1_822)">
                                        <path
                                            d="M9.5 19C14.7467 19 19 14.7467 19 9.5C19 4.25329 14.7467 0 9.5 0C4.25329 0 0 4.25329 0 9.5C0 14.7467 4.25329 19 9.5 19Z"
                                            fill="#26A17B" />
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M10.6408 10.3212V10.32C10.5755 10.3248 10.2388 10.345 9.48773 10.345C8.88805 10.345 8.46589 10.3271 8.31745 10.32V10.3218C6.00895 10.2203 4.28589 9.8183 4.28589 9.33736C4.28589 8.85642 6.00895 8.45505 8.31745 8.35173V9.92161C8.46827 9.9323 8.90052 9.95783 9.49783 9.95783C10.2145 9.95783 10.5737 9.92814 10.6408 9.9222V8.35292C12.9445 8.45564 14.6635 8.85761 14.6635 9.33736C14.6635 9.8183 12.9445 10.2191 10.6408 10.3212ZM10.6408 8.18964V6.78483H13.8554V4.64258H5.10289V6.78483H8.31745V8.18905C5.70495 8.30898 3.74023 8.82673 3.74023 9.44661C3.74023 10.0665 5.70495 10.5836 8.31745 10.7042V15.206H10.6408V10.703C13.2491 10.583 15.2091 10.0659 15.2091 9.44661C15.2091 8.82733 13.2491 8.31017 10.6408 8.18964Z"
                                            fill="white" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_822">
                                            <rect width="19" height="19" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                                <span className="modal-form__row-text">USDT</span>
                            </div>
                            <div className="modal-form__row-right"></div>
                        </div>
                    </label>
                    <div className="modal-form__label">
                        <span className="modal-form__name">{lang == "ru" ? "Сеть" : "Network"}</span>
                        <div className="modal-form__dropdown dropdown">
                            <div className="modal-form__dropdown-head dropdown-head" onClick={() => setModalWithdrawalNetwork(!modalWithdrawalNetwork)}>
                                <div className="modal-form__dropdown-head-cotent dropdown-head-cotent">
                                    <span className="modal-form__dropdown-head-value dropdown-head-value">
                                        {networks[modalWithdrawalNetworkValue].name}
                                        <span className="modal-form__dropdown-head-value-fee">{lang == "ru" ? "Комиссия" : "Fee"} {networks[modalWithdrawalNetworkValue].fee} USDT</span>
                                    </span>
                                </div>
                                <div className="dropdown-head-icon">
                                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_1_831)">
                                            <path fillRule="evenodd" clipRule="evenodd"
                                                d="M8.96628 12.1177L4.72353 7.87495L5.78403 6.81445L9.49653 10.527L13.209 6.81445L14.2695 7.87495L10.0268 12.1177C9.88614 12.2583 9.6954 12.3373 9.49653 12.3373C9.29766 12.3373 9.10693 12.2583 8.96628 12.1177Z"
                                                fill="white" fillOpacity="0.7" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_1_831">
                                                <rect width="9" height="18" fill="white"
                                                    transform="translate(18.5 4.5) rotate(90)" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                            <div className={modalWithdrawalNetwork ? "modal-form__dropdown-content dropdown-content dropdown-content--active" : "modal-form__dropdown-content dropdown-content"}>
                                <ul className="modal-form__dropdown-list dropdown-list">
                                    {networks.map((network, index) => <li
                                        key={index}
                                        className="modal-form__dropdown-item dropdown-item"
                                        onClick={() => {
                                            setModalWithdrawalNetworkValue(index);
                                            setModalWithdrawalNetwork(false);
                                        }}>
                                        {network.name}
                                        <span className="modal-form__dropdown-head-value-fee">{lang == "ru" ? "Комиссия" : "Fee"} {network.fee} USDT</span>
                                    </li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                    <label className="modal-form__label">
                        <span className="modal-form__name">{lang == "ru" ? "Адрес" : "Address"}</span>
                        <div className="modal-form__row">
                            <div className="modal-form__row-left" style={{ width: "100%" }}>
                                <input
                                    required
                                    type="text"
                                    name="address"
                                    className="modal-form__input"
                                    placeholder="TAW6JqZoi4NRW9ZrK8QAunwTxgcCN1wtLD" />
                            </div>
                            <div className="modal-form__row-right">
                                <button className="modal-form__row-button-adress" type="button">
                                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_1_843)">
                                            <path
                                                d="M5.54167 1.58325C4.70181 1.58325 3.89636 1.91688 3.3025 2.51075C2.70863 3.10461 2.375 3.91007 2.375 4.74992L2.375 14.2499C2.375 15.0898 2.70863 15.8952 3.3025 16.4891C3.89636 17.083 4.70181 17.4166 5.54167 17.4166H16.625V1.58325L5.54167 1.58325ZM13.4583 7.71867L11.4792 6.08625L9.5 7.71867V3.16659L13.4583 3.16659V7.71867ZM3.95833 14.2499C3.95833 13.83 4.12515 13.4273 4.42208 13.1303C4.71901 12.8334 5.12174 12.6666 5.54167 12.6666H15.0417V15.8333H5.54167C5.12174 15.8333 4.71901 15.6664 4.42208 15.3695C4.12515 15.0726 3.95833 14.6698 3.95833 14.2499Z"
                                                fill="#0079EC" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_1_843">
                                                <rect width="19" height="19" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </label>
                    <label className="modal-form__label">
                        <span className="modal-form__name">{lang == "ru" ? "Сумма к выводу" : "Amount to withdraw"}</span>
                        <div className="modal-form__row">
                            <div className="modal-form__row-left">
                                <input
                                    required
                                    step={0.01}
                                    name="summ"
                                    type="number"
                                    placeholder="10000"
                                    className="modal-form__input"
                                    max={data.Wallet.balanceUsdt} />
                            </div>
                            <div className="modal-form__row-right">
                                <span className="modal-form__row-valute">USDT</span>
                                <button
                                    type="button"
                                    className="modal-form__row-btn-all"
                                    onClick={() => {
                                        (document.querySelector("input[name='summ']") as HTMLInputElement).value = data.Wallet.balanceUsdt.toString();
                                    }}>
                                    {lang == "ru" ? "Все" : "All"}
                                </button>
                            </div>
                        </div>
                    </label>
                    <div className="modal-form__btns">
                        <button className="modal-form__btn-submit btn-main" onClick={() => {
                            setModalWithdrawal(false);
                            setModalWithdrawalSuccess(true);
                        }}>
                            {lang == "ru" ? "Вывести средства" : "Withdraw funds"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
        <div className={modalWithdrawalSuccess ? "modal modal-withdrawal-success modal--visible" : "modal modal-withdrawal-success"}>
            <div className="modal__window">
                <button className="modal__btn-close" type="button" onClick={() => setModalWithdrawalSuccess(false)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
                            fill="white" fillOpacity="0.35" />
                    </svg>
                </button>
                <h3 className="modal__title">{lang == "ru" ? "Вывод средств" : "Withdrawal of funds"}</h3>
                <div className="modal-withdrawal-success__content">
                    <div className="modal-withdrawal-success__img">
                        <img src="/Images/modal/1.png" alt="img" className="modal-withdrawal-success-image" />
                    </div>
                    <p className="modal-withdrawal-success__text">{lang == "ru" ? "Успешная транзакция!" : "Successful transaction!"}</p>
                    <div className="modal-withdrawal-success__value">
                        <svg width="53" height="53" viewBox="0 0 53 53" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M26.5 47.9524L0 21.4944L10.1083 5.04761H42.8917L53 21.4944L26.5 47.9524ZM29.15 23.8184V20.547C33.92 20.7853 38.372 21.7268 39.75 22.9454C38.1482 24.3667 32.4095 25.4006 26.5 25.4006C20.5905 25.4006 14.8518 24.3667 13.25 22.9454C14.6133 21.7239 19.08 20.8002 23.85 20.5321V23.8184H29.15ZM13.25 22.9335V24.903C14.6133 26.1246 19.0653 27.0482 23.85 27.3164V34.5446H29.15V27.3045C33.92 27.0631 38.3838 26.1246 39.75 24.903V20.976C38.3838 19.7544 33.92 18.8159 29.15 18.5626V15.7738H37.1V11.7515H15.9V15.7738H23.85V18.5626C19.0653 18.8159 14.6133 19.7544 13.25 20.976V22.9335Z"
                                fill="#009393" />
                        </svg>
                        <span className="modal-withdrawal-success__value-sp">9,998.80</span>
                    </div>
                    <div className="modal-withdrawal-success__bottom">
                        <Link href="" className="modal-withdrawal-success__link btn-main">{lang == "ru" ? "Смотреть на tronscan.org" : "View on tronscan.org"}</Link>
                    </div>
                </div>
            </div>
        </div>
        <div className={modalWithdrawalHistory ? "modal modal-conclusion-history modal--visible" : "modal modal-conclusion-history"}>
            <div className="modal__window">
                <button className="modal__btn-close" type="button" onClick={() => setModalWithdrawalHistory(false)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
                            fill="white" fillOpacity="0.35" />
                    </svg>
                </button>
                <h3 className="modal__title">
                    {lang == "ru" ? "История выводов" : "Withdrawal history"} <span className="conclusion-history-value">{data.History.length}</span>
                </h3>
                <div className="modal-conclusion-history__table">
                    <div className="modal-conclusion-history__table-head">
                        <div className="modal-conclusion-history__table-head-box modal-conclusion-history__table-summ">
                            {lang == "ru" ? "Сумма" : "Amount"}
                        </div>
                        <div className="modal-conclusion-history__table-head-box modal-conclusion-history__table-date">
                            {lang == "ru" ? "Дата" : "Date"}
                        </div>
                        <div className="modal-conclusion-history__table-head-box modal-conclusion-history__table-adress">
                            {lang == "ru" ? "Адрес" : "Address"}
                        </div>
                        <div className="modal-conclusion-history__table-head-box modal-conclusion-history__table-status">
                            {lang == "ru" ? "Статус" : "Status"}
                        </div>
                    </div>
                    <div className="modal-conclusion-history__table-main">
                        {data.History.map((item, index) => <div className="modal-conclusion-history__table-row" key={index}>
                            <div className="modal-conclusion-history__table-box modal-conclusion-history__table-summ">
                                <span className="modal-conclusion-history__table-box-mob">
                                    {lang == "ru" ? "Сумма" : "Amount"}
                                </span>
                                <div className="modal-conclusion-history__table-box-content">
                                    {item.summ} USDT
                                </div>
                            </div>
                            <div className="modal-conclusion-history__table-box modal-conclusion-history__table-date">
                                <span className="modal-conclusion-history__table-box-mob">
                                    {lang == "ru" ? "Дата" : "Date"}
                                </span>
                                <div className="modal-conclusion-history__table-box-content">
                                    {(() => {
                                        const date = new Date(item.date);

                                        return lang == "ru"
                                            ? date.toLocaleString("ru-RU", {
                                                day: "2-digit",
                                                month: "long",
                                                year: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit"
                                            }) + " года"
                                            : date.toLocaleString("en-US", {
                                                day: "2-digit",
                                                month: "long",
                                                year: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit"
                                            });
                                    })()}
                                </div>
                            </div>
                            <div className="modal-conclusion-history__table-box modal-conclusion-history__table-adress">
                                <span className="modal-conclusion-history__table-box-mob">
                                    {lang == "ru" ? "Адрес" : "Address"}
                                </span>
                                <div className="modal-conclusion-history__table-box-content">
                                    <Link
                                        target="_blank"
                                        href={item.link}
                                        className="modal-conclusion-history__table-adress-link">{item.address}</Link>
                                </div>
                            </div>
                            <div className="modal-conclusion-history__table-box modal-conclusion-history__table-status">
                                <span className="modal-conclusion-history__table-box-mob">
                                    {lang == "ru" ? "Статус" : "Status"}
                                </span>
                                <div className="modal-conclusion-history__table-box-content">
                                    <span
                                        className={`modal-conclusion-history__table-status-text ${item.status == 0 ? "table-status-text-success" : item.status == 1 ? "table-status-text-process" : "table-status-text-error"}`}>
                                        {item.status == 0 ? lang == "ru" ? "Успешно" : "Success"
                                            : item.status == 1
                                                ? lang == "ru" ? "В процессе " : "In process " + item.confirmations
                                                : lang == "ru" ? "Отклонено" : "Rejected"}
                                    </span>
                                </div>
                            </div>
                        </div>)}
                    </div>
                </div>
            </div>
        </div>
    </>
}