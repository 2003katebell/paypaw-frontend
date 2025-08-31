// Conversion
// Imports

"use client";

import { useState, useEffect } from "react";

// Components

import { useContextState } from "@/components/Layout";

// Content

// eslint-disable-next-line @typescript-eslint/no-explicit-any 
export default function Conversion({ shop }: { shop: any }) {
    // Variables

    const { lang } = useContextState();

    const [data, setData] = useState(shop.conversion);

    const [dropdownUSDT, setDropdownUSDT] = useState(false);
    const [dropdownEthereum, setDropdownEthereum] = useState(false);
    const [dropdownLitecoin, setDropdownLitecoin] = useState(false);
    const [dropdownUSDC, setDropdownUSDC] = useState(false);
    const [dropdownMonero, setDropdownMonero] = useState(false);
    const [dropdownPolygon, setDropdownPolygon] = useState(false);

    // Dropdown

    useEffect(() => {
        const setSelect = (e: Event) => {
            if (e.target instanceof Element && !e.target.closest(".dropdown")) {
                setDropdownUSDT(false);
                setDropdownEthereum(false);
                setDropdownLitecoin(false);
                setDropdownUSDC(false);
                setDropdownMonero(false);
                setDropdownPolygon(false);
            }
        }

        document.addEventListener("click", setSelect);
        return () => document.removeEventListener("click", setSelect);
    }, [setDropdownUSDT, setDropdownEthereum, setDropdownLitecoin, setDropdownUSDC, setDropdownMonero, setDropdownPolygon]);

    // Currencies

    const currencies = {
        "USDT (Tether)": {
            name: "USDT (Tether)",
            network: "TRC-20",
            icon: <svg width="45" height="45" viewBox="0 0 45 45" fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_1_1702)">
                    <path
                        d="M22.5 45C34.9264 45 45 34.9264 45 22.5C45 10.0736 34.9264 0 22.5 0C10.0736 0 0 10.0736 0 22.5C0 34.9264 10.0736 45 22.5 45Z"
                        fill="#26A17B" />
                    <path fillRule="evenodd" clipRule="evenodd"
                        d="M25.2028 24.445V24.4422C25.0481 24.4534 24.2508 24.5012 22.4719 24.5012C21.0516 24.5012 20.0517 24.459 19.7002 24.4422V24.4464C14.2327 24.2059 10.1517 23.2539 10.1517 22.1148C10.1517 20.9758 14.2327 20.0251 19.7002 19.7804V23.4986C20.0573 23.5239 21.0811 23.5844 22.4958 23.5844C24.1931 23.5844 25.0439 23.514 25.2028 23.5V19.7833C30.6591 20.0265 34.7302 20.9786 34.7302 22.1148C34.7302 23.2539 30.6591 24.2031 25.2028 24.445ZM25.2028 19.3965V16.0694H32.8162V10.9956H12.0867V16.0694H19.7002V19.3951C13.5127 19.6792 8.85938 20.9054 8.85938 22.3736C8.85938 23.8417 13.5127 25.0665 19.7002 25.352V36.0142H25.2028V25.3492C31.3805 25.0651 36.0225 23.8403 36.0225 22.3736C36.0225 20.9069 31.3805 19.682 25.2028 19.3965Z"
                        fill="white" />
                </g>
                <defs>
                    <clipPath id="clip0_1_1702">
                        <rect width="45" height="45" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        },
        "Ethereum": {
            name: "Ethereum",
            network: "ERC-20",
            icon: <svg width="45" height="45" viewBox="0 0 45 45" fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_1_1727)">
                    <path
                        d="M22.5 45C34.9264 45 45 34.9264 45 22.5C45 10.0736 34.9264 0 22.5 0C10.0736 0 0 10.0736 0 22.5C0 34.9264 10.0736 45 22.5 45Z"
                        fill="#627EEA" />
                    <path d="M23.2012 5.625V18.0984L33.7438 22.8094L23.2012 5.625Z"
                        fill="white" fillOpacity="0.602" />
                    <path d="M23.2003 5.625L12.6562 22.8094L23.2003 18.0984V5.625Z"
                        fill="white" />
                    <path d="M23.2012 30.8925V39.3679L33.7509 24.7725L23.2012 30.8925Z"
                        fill="white" fillOpacity="0.602" />
                    <path d="M23.2003 39.3679V30.8911L12.6562 24.7725L23.2003 39.3679Z"
                        fill="white" />
                    <path d="M23.2012 28.9306L33.7438 22.8092L23.2012 18.1011V28.9306Z"
                        fill="white" fillOpacity="0.2" />
                    <path d="M12.6562 22.8092L23.2003 28.9306V18.1011L12.6562 22.8092Z"
                        fill="white" fillOpacity="0.602" />
                </g>
                <defs>
                    <clipPath id="clip0_1_1727">
                        <rect width="45" height="45" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        },
        "Litecoin": {
            name: "Litecoin",
            network: "LTC",
            icon: <svg width="45" height="45" viewBox="0 0 45 45" fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_1_1758)">
                    <path
                        d="M22.5 0C18.0499 0 13.6998 1.3196 9.99968 3.79193C6.29957 6.26427 3.41569 9.77829 1.71272 13.8896C0.00974894 18.001 -0.435826 22.525 0.432341 26.8895C1.30051 31.2541 3.44343 35.2632 6.59011 38.4099C9.73679 41.5566 13.7459 43.6995 18.1105 44.5677C22.4751 45.4358 26.9991 44.9903 31.1104 43.2873C35.2217 41.5843 38.7357 38.7004 41.2081 35.0003C43.6804 31.3002 45 26.9501 45 22.5C45 16.5326 42.6295 10.8097 38.4099 6.5901C34.1903 2.37053 28.4674 0 22.5 0Z"
                        fill="white" />
                    <path
                        d="M22.5 0C18.0499 0 13.6998 1.3196 9.99968 3.79193C6.29957 6.26427 3.41569 9.77829 1.71272 13.8896C0.00974894 18.001 -0.435826 22.525 0.432341 26.8895C1.30051 31.2541 3.44343 35.2632 6.59011 38.4099C9.73679 41.5566 13.7459 43.6995 18.1105 44.5677C22.4751 45.4358 26.9991 44.9903 31.1104 43.2873C35.2217 41.5843 38.7357 38.7004 41.2081 35.0003C43.6804 31.3002 45 26.9501 45 22.5C45 16.5326 42.6295 10.8097 38.4099 6.5901C34.1903 2.37053 28.4674 0 22.5 0ZM22.0088 6.89625H26.8538C26.9529 6.89637 27.0506 6.9194 27.1393 6.96354C27.2281 7.00767 27.3054 7.07172 27.3653 7.15068C27.4252 7.22964 27.4661 7.32137 27.4847 7.41872C27.5033 7.51607 27.4991 7.6164 27.4725 7.71187L23.6663 20.6831L27.2381 19.5919L26.4731 22.1887L22.8656 23.2388L20.5256 31.14H33.0431C33.1423 31.1405 33.2401 31.164 33.3287 31.2086C33.4173 31.2532 33.4944 31.3177 33.554 31.3971C33.6136 31.4764 33.6539 31.5685 33.672 31.666C33.6901 31.7636 33.6853 31.864 33.6581 31.9594L32.5669 35.7094C32.5144 35.8876 32.4057 36.0441 32.257 36.1556C32.1084 36.2671 31.9277 36.3276 31.7419 36.3281H12.6244L15.855 25.4119L12.2813 26.4994L13.0688 23.9475L16.65 22.86L21.1913 7.5225C21.2411 7.34315 21.348 7.18496 21.4959 7.07193C21.6438 6.9589 21.8245 6.89722 22.0106 6.89625"
                        fill="#024D94" />
                </g>
                <defs>
                    <clipPath id="clip0_1_1758">
                        <rect width="45" height="45" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        },
        "USDC": {
            name: "USDC",
            network: "Solana",
            icon: <svg width="45" height="45" viewBox="0 0 45 45" fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_1_1782)">
                    <path
                        d="M22.5 45C34.9264 45 45 34.9264 45 22.5C45 10.0736 34.9264 0 22.5 0C10.0736 0 0 10.0736 0 22.5C0 34.9264 10.0736 45 22.5 45Z"
                        fill="#3E73C4" />
                    <path
                        d="M28.1555 25.4867C28.1555 22.4999 26.3555 21.4761 22.7555 21.0486C20.1848 20.7069 19.6715 20.0249 19.6715 18.8296C19.6715 17.6342 20.5294 16.8664 22.2422 16.8664C23.7848 16.8664 24.6426 17.3783 25.0701 18.6594C25.115 18.783 25.1966 18.8901 25.3038 18.9662C25.4111 19.0423 25.5391 19.0839 25.6706 19.0855H27.0417C27.1209 19.0876 27.1997 19.0736 27.2733 19.0444C27.3469 19.0151 27.4138 18.9712 27.47 18.9153C27.5261 18.8594 27.5704 18.7927 27.6 18.7192C27.6296 18.6458 27.6439 18.567 27.6422 18.4878V18.4035C27.4746 17.4766 27.0056 16.631 26.3081 15.9981C25.6106 15.3652 24.7236 14.9803 23.7848 14.9033V12.8558C23.7848 12.5141 23.5275 12.2581 23.1 12.1724H21.8133C21.4715 12.1724 21.2142 12.4283 21.1284 12.8558V14.8189C18.5564 15.1592 16.9294 16.8664 16.9294 19.0011C16.9294 21.8164 18.6422 22.926 22.2422 23.3535C24.6426 23.7796 25.4133 24.2928 25.4133 25.6583C25.4133 27.0224 24.2137 27.9617 22.5853 27.9617C20.3564 27.9617 19.5858 27.0238 19.3284 25.7427C19.244 25.4024 18.9853 25.2308 18.728 25.2308H17.2711C17.192 25.2289 17.1134 25.243 17.0399 25.2724C16.9664 25.3017 16.8997 25.3456 16.8437 25.4015C16.7877 25.4574 16.7436 25.524 16.7141 25.5974C16.6846 25.6708 16.6703 25.7494 16.672 25.8285V25.9128C17.0137 28.0475 18.3862 29.5831 21.2142 30.0106V32.0596C21.2142 32.3999 21.4715 32.6572 21.899 32.7416H23.1858C23.5275 32.7416 23.7848 32.4856 23.8706 32.0596V30.0092C26.4426 29.5831 28.1555 27.7902 28.1555 25.4853V25.4867Z"
                        fill="white" />
                    <path
                        d="M18.1284 34.4489C11.4431 32.0583 8.01465 24.6333 10.5009 18.0619C11.7862 14.4759 14.6142 11.7464 18.1284 10.4653C18.4715 10.2952 18.6417 10.0392 18.6417 9.61172V8.41641C18.6417 8.07609 18.4715 7.82016 18.1284 7.73438C18.0426 7.73438 17.8711 7.73437 17.7853 7.81875C15.8565 8.42108 14.0659 9.39899 12.5167 10.6962C10.9674 11.9934 9.68999 13.5842 8.75806 15.3771C7.82613 17.17 7.25805 19.1295 7.08654 21.1429C6.91503 23.1562 7.14347 25.1836 7.75872 27.1083C9.29997 31.8895 12.9857 35.5598 17.7853 37.0955C18.1284 37.2656 18.4715 37.0955 18.5559 36.7537C18.6417 36.6694 18.6417 36.5822 18.6417 36.412V35.2167C18.6417 34.9608 18.3857 34.6205 18.1284 34.4489ZM27.2128 7.82016C26.8697 7.64859 26.5265 7.82016 26.4422 8.16047C26.3564 8.24625 26.3564 8.33203 26.3564 8.50219V9.6975C26.3564 10.0392 26.6123 10.3795 26.8697 10.5511C33.555 12.9417 36.9834 20.3667 34.4972 26.9381C33.2118 30.5241 30.3839 33.2536 26.8697 34.5347C26.5265 34.7048 26.3564 34.9608 26.3564 35.3883V36.5836C26.3564 36.9239 26.5265 37.1798 26.8697 37.2656C26.9554 37.2656 27.127 37.2656 27.2128 37.1813C29.1416 36.5789 30.9321 35.601 32.4814 34.3038C34.0307 33.0066 35.3081 31.4158 36.24 29.6229C37.1719 27.83 37.74 25.8705 37.9115 23.8571C38.083 21.8438 37.8546 19.8164 37.2393 17.8917C35.6981 13.0261 31.9265 9.35578 27.2128 7.82016Z"
                        fill="white" />
                </g>
                <defs>
                    <clipPath id="clip0_1_1782">
                        <rect width="45" height="45" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        },
        "Monero": {
            name: "Monero",
            network: "XMR",
            icon: <svg width="45" height="45" viewBox="0 0 45 45" fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_1_1809)">
                    <path
                        d="M22.4996 0C10.0754 0 0 10.0753 0 22.4998C0 24.9831 0.402539 27.3718 1.14574 29.6067H7.875V10.6759L22.5 25.3009L37.1246 10.6759V29.6065H43.8539C44.5976 27.3716 45.0002 24.9829 45.0002 22.4996C45 10.0751 34.9244 0 22.4996 0Z"
                        fill="#FF6600" />
                    <path
                        d="M19.1366 28.6632L12.754 22.2804V34.1923H3.27344C7.22324 40.6721 14.3566 44.9993 22.4992 44.9993C30.6417 44.9993 37.7758 40.6721 41.7251 34.1923H32.2446V22.2803L25.862 28.6629L22.4993 32.0254L19.137 28.6631L19.1366 28.6632Z"
                        fill="#4C4C4C" />
                </g>
                <defs>
                    <clipPath id="clip0_1_1809">
                        <rect width="45" height="45" fill="white" />
                    </clipPath>
                </defs>
            </svg>
        },
        "Polygon": {
            name: "Polygon",
            network: "Matic",
            icon: <svg width="45" height="45" viewBox="0 0 45 45" fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M30.6825 28.5321L38.6888 23.9665C38.8958 23.8474 39.068 23.6762 39.1884 23.47C39.3088 23.2638 39.3731 23.0296 39.375 22.7908V13.6577C39.375 13.4185 39.3115 13.1836 39.1909 12.9771C39.0703 12.7705 38.897 12.5997 38.6888 12.4821L30.6825 7.91645C30.4734 7.79744 30.2369 7.73486 29.9963 7.73486C29.7556 7.73486 29.5191 7.79744 29.31 7.91645L21.3038 12.4821C21.0955 12.5997 20.9222 12.7705 20.8016 12.9771C20.681 13.1836 20.6175 13.4185 20.6175 13.6577V29.9777L15.0037 33.1783L9.39 29.9777V23.5746L15.0037 20.374L18.705 22.4871V18.1915L15.69 16.4702C15.4803 16.353 15.244 16.2914 15.0037 16.2914C14.7635 16.2914 14.5272 16.353 14.3175 16.4702L6.31125 21.0358C6.10297 21.1534 5.92968 21.3242 5.8091 21.5308C5.68852 21.7374 5.62499 21.9723 5.625 22.2115V31.3427C5.625 31.8265 5.8875 32.2765 6.31125 32.5183L14.3175 37.0858C14.5272 37.2031 14.7635 37.2646 15.0037 37.2646C15.244 37.2646 15.4803 37.2031 15.69 37.0858L23.6962 32.5183C23.9042 32.4009 24.0774 32.2304 24.1979 32.0242C24.3185 31.8179 24.3822 31.5834 24.3825 31.3446V15.0227L24.4819 14.9665L29.9944 11.8221L35.6081 15.0227V21.4258L29.9944 24.6265L26.2969 22.519V26.8146L29.3081 28.5321C29.5178 28.6493 29.7541 28.7109 29.9944 28.7109C30.2346 28.7109 30.4728 28.6493 30.6825 28.5321Z"
                    fill="url(#paint0_linear_1_1833)" />
                <defs>
                    <linearGradient id="paint0_linear_1_1833" x1="5.51625" y1="32.239"
                        x2="37.7231" y2="13.3146" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#A726C1" />
                        <stop offset="0.88" stopColor="#803BDF" />
                        <stop offset="1" stopColor="#7B3FE4" />
                    </linearGradient>
                </defs>
            </svg>
        }
    }

    // Render

    return <div className="store-managment__content">
        <div className="store-managment-conversion">
            <div className="store-managment-conversion__head">
                <h2 className="store-managment-conversion__title store-management-title">{lang == "ru" ? "Автоматическая конвертация" : "Automatic conversion"}</h2>
                <p className="store-managment-conversion__subtitle store-management-subtitle">
                    {lang == "ru" ? "Это функция, которая позволяет автоматически конвертировать какую-либо полученную монету в любую другую выбранную монету. Условия конвертирования для каждой монеты свой, имейте это ввиду при выборе монеты для конвертации." : "This is a function that allows you to automatically convert any received coin into any other selected coin. The conversion conditions for each coin are different, so be aware of this when choosing a coin for conversion."}
                </p>
            </div>
            <div className="store-managment-conversion__rows">
                <div className="store-managment-conversion__row">
                    <div className="store-managment-conversion__box">
                        {currencies["USDT (Tether)"].icon}
                        <div className="store-managment-conversion__box-content">
                            <span className="store-managment-conversion__box-name">
                                USDT (Tether)
                                <span
                                    className="store-managment-conversion__box-percent box-percent-blue">0%</span>
                            </span>
                            <span className="store-managment-conversion__box-sub">{currencies["USDT (Tether)"].network}</span>
                        </div>
                        <svg className="store-managment-conversion__box-icon" width="29" height="29"
                            viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="29" height="29" rx="14.5" fill="#0079EC" />
                            <path
                                d="M16.068 8.28613L20.9105 13.1286H7.57705V11.8223H17.7571L15.1445 9.20969L16.068 8.28613ZM20.6401 15.0881V16.3944H10.4601L13.0727 19.007L12.1491 19.9305L7.30664 15.0881H20.6401Z"
                                fill="white" />
                        </svg>
                    </div>
                    <div className="store-managment-conversion__dropdown dropdown">
                        <div className="store-managment-conversion__dropdown-head dropdown-head" onClick={() => setDropdownUSDT(!dropdownUSDT)}>
                            <div
                                className="store-managment-conversion__dropdown-head-cotent dropdown-head-value">
                                {currencies[data[0] as keyof typeof currencies].icon}
                                <div className="store-managment-conversion__dropdown-head-body">
                                    <span
                                        className="store-managment-conversion__dropdown-head-name">{data[0]}</span>
                                    <span
                                        className="store-managment-conversion__dropdown-head-sub">{currencies[data[0] as keyof typeof currencies].network}</span>
                                </div>
                            </div>
                            <div className="dropdown-head-icon">
                                <svg width="24" height="12" viewBox="0 0 24 12" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_1_1698)">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M11.9544 10.1569L6.29739 4.49994L7.71139 3.08594L12.6614 8.03594L17.6114 3.08594L19.0254 4.49994L13.3684 10.1569C13.1809 10.3444 12.9266 10.4497 12.6614 10.4497C12.3962 10.4497 12.1419 10.3444 11.9544 10.1569Z"
                                            fill="white" fillOpacity="0.7" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_1698">
                                            <rect width="12" height="24" fill="white"
                                                transform="translate(24.666) rotate(90)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className={dropdownUSDT ? "store-managment-conversion__dropdown-content dropdown-content dropdown-content--active" : "store-managment-conversion__dropdown-content dropdown-content"}>
                            <ul className="store-managment-conversion__dropdown-list dropdown-list">
                                {Object.keys(currencies).map(currency => <li
                                    key={currency}
                                    className="store-managment-conversion__dropdown-item dropdown-item"
                                    onClick={() => {
                                        setDropdownUSDT(false);
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        setData((prev: any) => {
                                            const newData = [...prev];
                                            newData[0] = currency;
                                            return newData;
                                        });

                                        // Вот здесь можно отправить запрос
                                    }}>
                                    {currencies[currency as keyof typeof currencies].icon}
                                    <div className="store-managment-conversion__dropdown-head-body">
                                        <span className="store-managment-conversion__dropdown-head-name">{currency}</span>
                                        <span className="store-managment-conversion__dropdown-head-sub">{currencies[currency as keyof typeof currencies].network}</span>
                                    </div>
                                </li>)}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="store-managment-conversion__row">
                    <div className="store-managment-conversion__box">
                        {currencies[data[1] as keyof typeof currencies].icon}
                        <div className="store-managment-conversion__box-content">
                            <span className="store-managment-conversion__box-name">
                                Ethereum
                                <span
                                    className="store-managment-conversion__box-percent box-percent-white">0%</span>
                            </span>
                            <span className="store-managment-conversion__box-sub">{currencies[data[1] as keyof typeof currencies].network}</span>
                        </div>
                        <svg className="store-managment-conversion__box-icon" width="29" height="29"
                            viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="29" height="29" rx="14.5" fill="#0079EC" />
                            <path
                                d="M16.068 8.28613L20.9105 13.1286H7.57705V11.8223H17.7571L15.1445 9.20969L16.068 8.28613ZM20.6401 15.0881V16.3944H10.4601L13.0727 19.007L12.1491 19.9305L7.30664 15.0881H20.6401Z"
                                fill="white" />
                        </svg>
                    </div>
                    <div className="store-managment-conversion__dropdown dropdown">
                        <div className="store-managment-conversion__dropdown-head dropdown-head" onClick={() => setDropdownEthereum(!dropdownEthereum)}>
                            <div
                                className="store-managment-conversion__dropdown-head-cotent dropdown-head-value">
                                {currencies[data[1] as keyof typeof currencies].icon}
                                <div className="store-managment-conversion__dropdown-head-body">
                                    <span
                                        className="store-managment-conversion__dropdown-head-name">{data[1]}</span>
                                    <span
                                        className="store-managment-conversion__dropdown-head-sub">{currencies[data[1] as keyof typeof currencies].network}</span>
                                </div>
                            </div>
                            <div className="dropdown-head-icon">
                                <svg width="24" height="12" viewBox="0 0 24 12" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_1_1698)">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M11.9544 10.1569L6.29739 4.49994L7.71139 3.08594L12.6614 8.03594L17.6114 3.08594L19.0254 4.49994L13.3684 10.1569C13.1809 10.3444 12.9266 10.4497 12.6614 10.4497C12.3962 10.4497 12.1419 10.3444 11.9544 10.1569Z"
                                            fill="white" fillOpacity="0.7" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_1698">
                                            <rect width="12" height="24" fill="white"
                                                transform="translate(24.666) rotate(90)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className={dropdownEthereum ? "store-managment-conversion__dropdown-content dropdown-content dropdown-content--active" : "store-managment-conversion__dropdown-content dropdown-content"}>
                            <ul className="store-managment-conversion__dropdown-list dropdown-list">
                                {Object.keys(currencies).map(currency => <li
                                    key={currency}
                                    className="store-managment-conversion__dropdown-item dropdown-item"
                                    onClick={() => {
                                        setDropdownUSDT(false);
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        setData((prev: any) => {
                                            const newData = [...prev];
                                            newData[0] = currency;
                                            return newData;
                                        });

                                        // Вот здесь можно отправить запрос
                                    }}>
                                    {currencies[currency as keyof typeof currencies].icon}
                                    <div className="store-managment-conversion__dropdown-head-body">
                                        <span className="store-managment-conversion__dropdown-head-name">{currency}</span>
                                        <span className="store-managment-conversion__dropdown-head-sub">{currencies[currency as keyof typeof currencies].network}</span>
                                    </div>
                                </li>)}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="store-managment-conversion__row">
                    <div className="store-managment-conversion__box">
                        {currencies[data[2] as keyof typeof currencies].icon}
                        <div className="store-managment-conversion__box-content">
                            <span className="store-managment-conversion__box-name">
                                Litecoin
                                <span
                                    className="store-managment-conversion__box-percent box-percent-red">2%</span>
                            </span>
                            <span className="store-managment-conversion__box-sub">{currencies[data[2] as keyof typeof currencies].network}</span>
                        </div>
                        <svg className="store-managment-conversion__box-icon" width="29" height="29"
                            viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="29" height="29" rx="14.5" fill="#0079EC" />
                            <path
                                d="M16.068 8.28613L20.9105 13.1286H7.57705V11.8223H17.7571L15.1445 9.20969L16.068 8.28613ZM20.6401 15.0881V16.3944H10.4601L13.0727 19.007L12.1491 19.9305L7.30664 15.0881H20.6401Z"
                                fill="white" />
                        </svg>
                    </div>
                    <div className="store-managment-conversion__dropdown dropdown">
                        <div className="store-managment-conversion__dropdown-head dropdown-head" onClick={() => setDropdownLitecoin(!dropdownLitecoin)}>
                            <div
                                className="store-managment-conversion__dropdown-head-cotent dropdown-head-value">
                                {currencies[data[2] as keyof typeof currencies].icon}
                                <div className="store-managment-conversion__dropdown-head-body">
                                    <span
                                        className="store-managment-conversion__dropdown-head-name">{data[2]}</span>
                                    <span
                                        className="store-managment-conversion__dropdown-head-sub">{currencies[data[2] as keyof typeof currencies].network}</span>
                                </div>
                            </div>
                            <div className="dropdown-head-icon">
                                <svg width="24" height="12" viewBox="0 0 24 12" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_1_1698)">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M11.9544 10.1569L6.29739 4.49994L7.71139 3.08594L12.6614 8.03594L17.6114 3.08594L19.0254 4.49994L13.3684 10.1569C13.1809 10.3444 12.9266 10.4497 12.6614 10.4497C12.3962 10.4497 12.1419 10.3444 11.9544 10.1569Z"
                                            fill="white" fillOpacity="0.7" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_1698">
                                            <rect width="12" height="24" fill="white"
                                                transform="translate(24.666) rotate(90)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className={dropdownLitecoin ? "store-managment-conversion__dropdown-content dropdown-content dropdown-content--active" : "store-managment-conversion__dropdown-content dropdown-content"}>
                            <ul className="store-managment-conversion__dropdown-list dropdown-list">
                                {Object.keys(currencies).map(currency => <li
                                    key={currency}
                                    className="store-managment-conversion__dropdown-item dropdown-item"
                                    onClick={() => {
                                        setDropdownUSDT(false);
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        setData((prev: any) => {
                                            const newData = [...prev];
                                            newData[0] = currency;
                                            return newData;
                                        });

                                        // Вот здесь можно отправить запрос
                                    }}>
                                    {currencies[currency as keyof typeof currencies].icon}
                                    <div className="store-managment-conversion__dropdown-head-body">
                                        <span className="store-managment-conversion__dropdown-head-name">{currency}</span>
                                        <span className="store-managment-conversion__dropdown-head-sub">{currencies[currency as keyof typeof currencies].network}</span>
                                    </div>
                                </li>)}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="store-managment-conversion__row">
                    <div className="store-managment-conversion__box">
                        {currencies[data[3] as keyof typeof currencies].icon}
                        <div className="store-managment-conversion__box-content">
                            <span className="store-managment-conversion__box-name">
                                USDC
                                <span
                                    className="store-managment-conversion__box-percent box-percent-blue">0%</span>
                            </span>
                            <span className="store-managment-conversion__box-sub">{currencies[data[3] as keyof typeof currencies].network}</span>
                        </div>
                        <svg className="store-managment-conversion__box-icon" width="29" height="29"
                            viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="29" height="29" rx="14.5" fill="#0079EC" />
                            <path
                                d="M16.068 8.28613L20.9105 13.1286H7.57705V11.8223H17.7571L15.1445 9.20969L16.068 8.28613ZM20.6401 15.0881V16.3944H10.4601L13.0727 19.007L12.1491 19.9305L7.30664 15.0881H20.6401Z"
                                fill="white" />
                        </svg>
                    </div>
                    <div className="store-managment-conversion__dropdown dropdown">
                        <div className="store-managment-conversion__dropdown-head dropdown-head" onClick={() => setDropdownUSDC(!dropdownUSDC)}>
                            <div
                                className="store-managment-conversion__dropdown-head-cotent dropdown-head-value">
                                {currencies[data[3] as keyof typeof currencies].icon}
                                <div className="store-managment-conversion__dropdown-head-body">
                                    <span
                                        className="store-managment-conversion__dropdown-head-name">{data[3]}</span>
                                    <span
                                        className="store-managment-conversion__dropdown-head-sub">{currencies[data[3] as keyof typeof currencies].network}</span>
                                </div>
                            </div>
                            <div className="dropdown-head-icon">
                                <svg width="24" height="12" viewBox="0 0 24 12" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_1_1698)">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M11.9544 10.1569L6.29739 4.49994L7.71139 3.08594L12.6614 8.03594L17.6114 3.08594L19.0254 4.49994L13.3684 10.1569C13.1809 10.3444 12.9266 10.4497 12.6614 10.4497C12.3962 10.4497 12.1419 10.3444 11.9544 10.1569Z"
                                            fill="white" fillOpacity="0.7" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_1698">
                                            <rect width="12" height="24" fill="white"
                                                transform="translate(24.666) rotate(90)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className={dropdownUSDC ? "store-managment-conversion__dropdown-content dropdown-content dropdown-content--active" : "store-managment-conversion__dropdown-content dropdown-content"}>
                            <ul className="store-managment-conversion__dropdown-list dropdown-list">
                                {Object.keys(currencies).map(currency => <li
                                    key={currency}
                                    className="store-managment-conversion__dropdown-item dropdown-item"
                                    onClick={() => {
                                        setDropdownUSDT(false);
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        setData((prev: any) => {
                                            const newData = [...prev];
                                            newData[0] = currency;
                                            return newData;
                                        });

                                        // Вот здесь можно отправить запрос
                                    }}>
                                    {currencies[currency as keyof typeof currencies].icon}
                                    <div className="store-managment-conversion__dropdown-head-body">
                                        <span className="store-managment-conversion__dropdown-head-name">{currency}</span>
                                        <span className="store-managment-conversion__dropdown-head-sub">{currencies[currency as keyof typeof currencies].network}</span>
                                    </div>
                                </li>)}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="store-managment-conversion__row">
                    <div className="store-managment-conversion__box">
                        {currencies[data[4] as keyof typeof currencies].icon}
                        <div className="store-managment-conversion__box-content">
                            <span className="store-managment-conversion__box-name">
                                Monero
                                <span
                                    className="store-managment-conversion__box-percent box-percent-blue">0%</span>
                            </span>
                            <span className="store-managment-conversion__box-sub">{currencies[data[4] as keyof typeof currencies].network}</span>
                        </div>
                        <svg className="store-managment-conversion__box-icon" width="29" height="29"
                            viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="29" height="29" rx="14.5" fill="#0079EC" />
                            <path
                                d="M16.068 8.28613L20.9105 13.1286H7.57705V11.8223H17.7571L15.1445 9.20969L16.068 8.28613ZM20.6401 15.0881V16.3944H10.4601L13.0727 19.007L12.1491 19.9305L7.30664 15.0881H20.6401Z"
                                fill="white" />
                        </svg>
                    </div>
                    <div className="store-managment-conversion__dropdown dropdown">
                        <div className="store-managment-conversion__dropdown-head dropdown-head" onClick={() => setDropdownMonero(!dropdownMonero)}>
                            <div
                                className="store-managment-conversion__dropdown-head-cotent dropdown-head-value">
                                {currencies[data[4] as keyof typeof currencies].icon}
                                <div className="store-managment-conversion__dropdown-head-body">
                                    <span
                                        className="store-managment-conversion__dropdown-head-name">{data[4]}</span>
                                    <span
                                        className="store-managment-conversion__dropdown-head-sub">{currencies[data[4] as keyof typeof currencies].network}</span>
                                </div>
                            </div>
                            <div className="dropdown-head-icon">
                                <svg width="24" height="12" viewBox="0 0 24 12" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_1_1698)">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M11.9544 10.1569L6.29739 4.49994L7.71139 3.08594L12.6614 8.03594L17.6114 3.08594L19.0254 4.49994L13.3684 10.1569C13.1809 10.3444 12.9266 10.4497 12.6614 10.4497C12.3962 10.4497 12.1419 10.3444 11.9544 10.1569Z"
                                            fill="white" fillOpacity="0.7" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_1698">
                                            <rect width="12" height="24" fill="white"
                                                transform="translate(24.666) rotate(90)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className={dropdownMonero ? "store-managment-conversion__dropdown-content dropdown-content dropdown-content--active" : "store-managment-conversion__dropdown-content dropdown-content"}>
                            <ul className="store-managment-conversion__dropdown-list dropdown-list">
                                {Object.keys(currencies).map(currency => <li
                                    key={currency}
                                    className="store-managment-conversion__dropdown-item dropdown-item"
                                    onClick={() => {
                                        setDropdownUSDT(false);
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        setData((prev: any) => {
                                            const newData = [...prev];
                                            newData[0] = currency;
                                            return newData;
                                        });

                                        // Вот здесь можно отправить запрос
                                    }}>
                                    {currencies[currency as keyof typeof currencies].icon}
                                    <div className="store-managment-conversion__dropdown-head-body">
                                        <span className="store-managment-conversion__dropdown-head-name">{currency}</span>
                                        <span className="store-managment-conversion__dropdown-head-sub">{currencies[currency as keyof typeof currencies].network}</span>
                                    </div>
                                </li>)}
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="store-managment-conversion__row">
                    <div className="store-managment-conversion__box">
                        {currencies[data[5] as keyof typeof currencies].icon}
                        <div className="store-managment-conversion__box-content">
                            <span className="store-managment-conversion__box-name">
                                Polygon
                                <span
                                    className="store-managment-conversion__box-percent box-percent-blue">0%</span>
                            </span>
                            <span className="store-managment-conversion__box-sub">{currencies[data[5] as keyof typeof currencies].network}</span>
                        </div>
                        <svg className="store-managment-conversion__box-icon" width="29" height="29"
                            viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="29" height="29" rx="14.5" fill="#0079EC" />
                            <path
                                d="M16.068 8.28613L20.9105 13.1286H7.57705V11.8223H17.7571L15.1445 9.20969L16.068 8.28613ZM20.6401 15.0881V16.3944H10.4601L13.0727 19.007L12.1491 19.9305L7.30664 15.0881H20.6401Z"
                                fill="white" />
                        </svg>
                    </div>
                    <div className="store-managment-conversion__dropdown dropdown">
                        <div className="store-managment-conversion__dropdown-head dropdown-head" onClick={() => setDropdownPolygon(!dropdownPolygon)}>
                            <div
                                className="store-managment-conversion__dropdown-head-cotent dropdown-head-value">
                                {currencies[data[5] as keyof typeof currencies].icon}
                                <div className="store-managment-conversion__dropdown-head-body">
                                    <span
                                        className="store-managment-conversion__dropdown-head-name">{data[5]}</span>
                                    <span
                                        className="store-managment-conversion__dropdown-head-sub">{currencies[data[5] as keyof typeof currencies].network}</span>
                                </div>
                            </div>
                            <div className="dropdown-head-icon">
                                <svg width="24" height="12" viewBox="0 0 24 12" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_1_1698)">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M11.9544 10.1569L6.29739 4.49994L7.71139 3.08594L12.6614 8.03594L17.6114 3.08594L19.0254 4.49994L13.3684 10.1569C13.1809 10.3444 12.9266 10.4497 12.6614 10.4497C12.3962 10.4497 12.1419 10.3444 11.9544 10.1569Z"
                                            fill="white" fillOpacity="0.7" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_1698">
                                            <rect width="12" height="24" fill="white"
                                                transform="translate(24.666) rotate(90)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                        </div>
                        <div className={dropdownPolygon ? "store-managment-conversion__dropdown-content dropdown-content dropdown-content--active" : "store-managment-conversion__dropdown-content dropdown-content"}>
                            <ul className="store-managment-conversion__dropdown-list dropdown-list">
                                {Object.keys(currencies).map(currency => <li
                                    key={currency}
                                    className="store-managment-conversion__dropdown-item dropdown-item"
                                    onClick={() => {
                                        setDropdownUSDT(false);
                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                        setData((prev: any) => {
                                            const newData = [...prev];
                                            newData[0] = currency;
                                            return newData;
                                        });

                                        // Вот здесь можно отправить запрос
                                    }}>
                                    {currencies[currency as keyof typeof currencies].icon}
                                    <div className="store-managment-conversion__dropdown-head-body">
                                        <span className="store-managment-conversion__dropdown-head-name">{currency}</span>
                                        <span className="store-managment-conversion__dropdown-head-sub">{currencies[currency as keyof typeof currencies].network}</span>
                                    </div>
                                </li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
}