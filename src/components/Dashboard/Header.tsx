// Header
// Imports

"use client";

import Link from "next/link";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

// Components

import { useContextState } from "@/components/Layout";

// Content

export default function Header() {
    // Variables

    const {
        lang,
        setNewLang,
        notification,
        setNewNotification
    } = useContextState();

    const pathname = usePathname();
    const [burgerMenu, setBurgerMenu] = useState(false);

    // Notifications

    useEffect(() => {
        // Пример, как обозначить новое уведомление

        setNewNotification(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Render

    return <>
        <header className="header">
            <div className="header__container container">
                <nav className="header__inner">
                    <div className="header__left">
                        <Link href="/" className="header__logo">
                            <svg width="36" height="31" viewBox="0 0 36 31" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M33.5808 7.99327C34.4735 8.35017 35.165 9.05874 35.5814 10.0415C36.2107 11.5294 36.1259 13.5233 35.3578 15.3763C34.2777 17.9469 32.1699 19.6717 30.1071 19.6717C29.6708 19.6722 29.2382 19.5913 28.8319 19.4333L28.8222 19.4296C27.9258 19.0727 27.2327 18.3641 26.8171 17.3806C26.1886 15.8934 26.2778 13.8981 27.0557 12.0428C28.1163 9.50579 30.2024 7.78092 32.2456 7.75037H32.2936C32.73 7.74992 33.1625 7.8308 33.5688 7.9888L33.5808 7.99327Z"
                                    fill="#0079EC" />
                                <path
                                    d="M13.238 12.2209C12.0739 12.2209 10.9412 11.6084 10.0486 10.496C9.25347 9.50579 8.69839 8.17284 8.49136 6.74227C7.99479 3.33426 9.50775 0.39117 11.9358 0.0365093C12.093 0.0132329 12.2517 0.00152796 12.4107 0.0014902C13.5741 0.0014902 14.7082 0.613205 15.5993 1.72338C16.3945 2.71285 16.9495 4.0473 17.1573 5.4801C17.6539 8.88812 16.1409 11.8312 13.7128 12.1859C13.5556 12.2091 13.3969 12.2208 13.238 12.2209Z"
                                    fill="#0079EC" />
                                <path
                                    d="M22.7621 12.2209C22.6032 12.2208 22.4445 12.2091 22.2873 12.1859C19.8592 11.8312 18.3462 8.88812 18.8428 5.48159C19.0498 4.0473 19.6049 2.71285 20.4 1.72338C21.2911 0.613205 22.4253 0.00149017 23.5887 0C23.7476 3.77555e-05 23.9063 0.0117427 24.0635 0.0350191C26.4916 0.39117 28.0046 3.33425 27.508 6.74078C27.298 8.17284 26.7459 9.50579 25.9515 10.496C25.0589 11.6084 23.927 12.2209 22.7621 12.2209Z"
                                    fill="#0079EC" />
                                <path
                                    d="M7.17793 19.4296L7.16743 19.4333C6.76188 19.5912 6.33009 19.6721 5.8945 19.6717C3.83397 19.6717 1.72693 17.9461 0.652029 15.3786C-0.124328 13.5233 -0.21284 11.5302 0.415746 10.04C0.830554 9.05725 1.5229 8.34644 2.41552 7.99253L2.42602 7.9888C2.83228 7.83063 3.26485 7.74975 3.7012 7.75037C5.76173 7.75037 7.86878 9.47599 8.94367 12.0436C9.72003 13.8988 9.80854 15.8919 9.17996 17.3821C8.76515 18.3649 8.0728 19.0727 7.17793 19.4296Z"
                                    fill="#0079EC" />
                                <path
                                    d="M27.4172 20.9838C26.2388 20.2805 25.1249 19.6151 24.3973 18.42C22.39 15.1118 21.1779 13.115 17.9997 13.115C14.8215 13.115 13.6063 15.1118 11.5945 18.42C10.8662 19.6153 9.75162 20.2813 8.57083 20.9868L8.56712 20.989C7.21168 21.7982 5.81124 22.6342 5.20666 24.2793C4.97157 24.8724 4.85317 25.5047 4.85786 26.142C4.85786 28.8206 6.95815 31 9.53851 31C10.8699 31 12.2869 30.5418 13.7863 30.0567C15.228 29.5903 16.7185 29.1082 18.0072 29.1082C19.2959 29.1082 20.7826 29.5903 22.219 30.0567L22.2595 30.0698C23.7409 30.547 25.1377 30.997 26.4608 30.997C29.0374 30.997 31.134 28.8176 31.134 26.1391C31.1361 25.5013 31.0152 24.8689 30.7777 24.2764C30.1731 22.6297 28.7719 21.793 27.4172 20.9838Z"
                                    fill="#0079EC" />
                            </svg>
                            <span className="header__logo-name">PayPaw</span>
                        </Link>
                        <ul className="header__list">
                            <li className="header__item">
                                <Link href="/dashboard" className={pathname == "/dashboard" ? "header__item-link header__item-link--active" : "header__item-link"}>
                                    {lang == "ru" ? "Дэшборд" : "Dashboard"}
                                </Link>
                            </li>
                            <li className="header__item">
                                <Link href="/dashboard/shops" className={pathname == "/dashboard/shops" ? "header__item-link header__item-link--active" : "header__item-link"}>
                                    {lang == "ru" ? "Магазины" : "Shops"}
                                    {/* <svg width="12" height="13" viewBox="0 0 12 13" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clip-path="url(#clip0_1_76)">
                                            <g clip-path="url(#clip1_1_76)">
                                                <path fill-rule="evenodd" clip-rule="evenodd"
                                                    d="M5.97622 8.5785L3.14772 5.75L3.85472 5.043L6.32972 7.518L8.80472 5.043L9.51172 5.75L6.68322 8.5785C6.58945 8.67223 6.4623 8.72489 6.32972 8.72489C6.19714 8.72489 6.06998 8.67223 5.97622 8.5785Z"
                                                    fill="white" />
                                            </g>
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_1_76">
                                                <rect width="12" height="12" fill="white"
                                                    transform="translate(0 0.5)" />
                                            </clipPath>
                                            <clipPath id="clip1_1_76">
                                                <rect width="6" height="12" fill="white"
                                                    transform="translate(12.333 3.5) rotate(90)" />
                                            </clipPath>
                                        </defs>
                                    </svg> */}
                                </Link>
                            </li>
                            <li className="header__item">
                                <Link href="" className="header__item-link">
                                    {lang == "ru" ? "API документация" : "API documentation"}
                                </Link>
                            </li>
                            <li className="header__item">
                                <Link href="/#contacts" className="header__item-link">
                                    {lang == "ru" ? "Поддержка" : "Support"}
                                </Link>
                            </li>
                            <li className="header__item">
                                <Link href="" className="header__item-link">
                                    {lang == "ru" ? "Новости" : "News"}
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="header__right">
                        <div className="header__right-cotent">
                            <Link href="/dashboard/notifications" className="header__notofication">
                                <svg width="25" height="25" viewBox="0 0 25 25" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_1_68)">
                                        <path
                                            d="M20.833 17.7083H22.9163V19.7917H2.08301V17.7083H4.16634V10.4167C4.16634 8.20654 5.04431 6.08692 6.60712 4.52412C8.16992 2.96132 10.2895 2.08334 12.4997 2.08334C14.7098 2.08334 16.8294 2.96132 18.3922 4.52412C19.955 6.08692 20.833 8.20654 20.833 10.4167V17.7083ZM18.7497 17.7083V10.4167C18.7497 8.75907 18.0912 7.16936 16.9191 5.99726C15.747 4.82516 14.1573 4.16668 12.4997 4.16668C10.8421 4.16668 9.25236 4.82516 8.08026 5.99726C6.90815 7.16936 6.24967 8.75907 6.24967 10.4167V17.7083H18.7497ZM9.37467 21.875H15.6247V23.9583H9.37467V21.875Z"
                                            fill="white" />
                                        {notification && <circle cx="19" cy="6" r="4" fill="#0079EC" />}
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_68">
                                            <rect width="25" height="25" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </Link>
                            <Link href="/dashboard/settings" className="header__profile">
                                <div className="header__profile-img">
                                    <img src="/Images/header/ava.png" alt="ava" className="header__profile-image" />
                                </div>
                                <div className="header__profile-cotent">
                                    <span className="header__profile-name">Андрей Криптов</span>
                                    <span className="header__profile-uid">UID: 501643</span>
                                </div>
                                {/* <svg width="18" height="19" viewBox="0 0 18 19" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_1_58)">
                                        <g clipPath="url(#clip1_1_58)">
                                            <path fillRule="evenodd" clipRule="evenodd"
                                                d="M8.96628 12.6178L4.72353 8.37501L5.78403 7.31451L9.49653 11.027L13.209 7.31451L14.2695 8.37501L10.0268 12.6178C9.88614 12.7584 9.6954 12.8374 9.49653 12.8374C9.29766 12.8374 9.10693 12.7584 8.96628 12.6178Z"
                                                fill="white" fillOpacity="0.7" />
                                        </g>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_58">
                                            <rect width="18" height="18" fill="white" transform="translate(0 0.5)" />
                                        </clipPath>
                                        <clipPath id="clip1_1_58">
                                            <rect width="9" height="18" fill="white"
                                                transform="translate(18.5 5) rotate(90)" />
                                        </clipPath>
                                    </defs>
                                </svg> */}
                            </Link>
                            <button
                                type="button"
                                className="header__lang"
                                onClick={() => setNewLang(lang == "ru" ? "en" : "ru")}>
                                {lang == "ru"
                                    ? <svg width="25" height="25" viewBox="0 0 25 25" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_1_63)">
                                            <g clipPath="url(#clip1_1_63)">
                                                <path
                                                    d="M12.4609 0.78125C7.38281 0.78125 3.04688 4.0625 1.44531 8.59375H23.5547C21.9141 4.0625 17.5781 0.78125 12.4609 0.78125Z"
                                                    fill="white" />
                                                <path
                                                    d="M12.4609 24.2188C17.5781 24.2188 21.9141 20.9375 23.5156 16.4062H1.44531C3.04688 20.9766 7.38281 24.2188 12.4609 24.2188Z"
                                                    fill="#FF0D25" />
                                                <path
                                                    d="M1.44531 8.59375C1.01563 9.80469 0.78125 11.1328 0.78125 12.5C0.78125 13.8672 1.01563 15.1953 1.44531 16.4062H23.5547C23.9844 15.1953 24.2188 13.8672 24.2188 12.5C24.2188 11.1328 23.9844 9.80469 23.5547 8.59375H1.44531Z"
                                                    fill="#0081E0" />
                                            </g>
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_1_63">
                                                <rect width="25" height="25" fill="white" />
                                            </clipPath>
                                            <clipPath id="clip1_1_63">
                                                <rect width="25" height="25" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                    : <img
                                        alt="lang"
                                        src="/Images/header/uk.svg"
                                        style={{ width: "25px", height: "25px" }} />}
                            </button>
                            <button
                                type="button"
                                className={burgerMenu ? "burger-btn burger-btn--active" : "burger-btn"}
                                onClick={() => setBurgerMenu(!burgerMenu)}>
                                <span className="burger-btn-line b1"></span>
                                <span className="burger-btn-line b2"></span>
                                <span className="burger-btn-line b3"></span>
                            </button>
                        </div>
                    </div>
                </nav>
            </div>
        </header>

        <div className={burgerMenu ? "burger-menu burger-menu--visible" : "burger-menu"}>
            <div className="burger-menu__window">
                <Link href="/dashboard/settings" className="header__profile">
                    <div className="header__profile-img">
                        <img src="/Images/header/ava.png" alt="ava" className="header__profile-image" />
                    </div>
                    <div className="header__profile-cotent">
                        <span className="header__profile-name">Андрей Криптов</span>
                        <span className="header__profile-uid">UID: 501643</span>
                    </div>
                </Link>
                <ul className="header__list">
                    <li className="header__item">
                        <Link href="/dashboard" className="header__item-link header__item-link--active">
                            {lang == "ru" ? "Дэшборд" : "Dashboard"}
                        </Link>
                    </li>
                    <li className="header__item">
                        <Link href="/dashboard/shops" className="header__item-link">
                            {lang == "ru" ? "Магазины" : "Shops"}
                            {/*<svg width="12" height="13" viewBox="0 0 12 13" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_1_76)">
                                    <g clip-path="url(#clip1_1_76)">
                                        <path fill-rule="evenodd" clip-rule="evenodd"
                                            d="M5.97622 8.5785L3.14772 5.75L3.85472 5.043L6.32972 7.518L8.80472 5.043L9.51172 5.75L6.68322 8.5785C6.58945 8.67223 6.4623 8.72489 6.32972 8.72489C6.19714 8.72489 6.06998 8.67223 5.97622 8.5785Z"
                                            fill="white"></path>
                                    </g>
                                </g>
                                <defs>
                                    <clipPath id="clip0_1_76">
                                        <rect width="12" height="12" fill="white" transform="translate(0 0.5)"></rect>
                                    </clipPath>
                                    <clipPath id="clip1_1_76">
                                        <rect width="6" height="12" fill="white"
                                            transform="translate(12.333 3.5) rotate(90)"></rect>
                                    </clipPath>
                                </defs>
                            </svg> */}
                        </Link>
                    </li>
                    <li className="header__item">
                        <Link href="" className="header__item-link">
                            {lang == "ru" ? "API документация" : "API documentation"}
                        </Link>
                    </li>
                    <li className="header__item">
                        <Link href="/#contacts" className="header__item-link">
                            {lang == "ru" ? "Поддержка" : "Support"}
                        </Link>
                    </li>
                    <li className="header__item">
                        <Link href="" className="header__item-link">
                            {lang == "ru" ? "Новости" : "News"}
                        </Link>
                    </li>
                </ul>
                <button className="header__lang" type="button">
                    <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_1_63)">
                            <g clipPath="url(#clip1_1_63)">
                                <path
                                    d="M12.4609 0.78125C7.38281 0.78125 3.04688 4.0625 1.44531 8.59375H23.5547C21.9141 4.0625 17.5781 0.78125 12.4609 0.78125Z"
                                    fill="white"></path>
                                <path
                                    d="M12.4609 24.2188C17.5781 24.2188 21.9141 20.9375 23.5156 16.4062H1.44531C3.04688 20.9766 7.38281 24.2188 12.4609 24.2188Z"
                                    fill="#FF0D25"></path>
                                <path
                                    d="M1.44531 8.59375C1.01563 9.80469 0.78125 11.1328 0.78125 12.5C0.78125 13.8672 1.01563 15.1953 1.44531 16.4062H23.5547C23.9844 15.1953 24.2188 13.8672 24.2188 12.5C24.2188 11.1328 23.9844 9.80469 23.5547 8.59375H1.44531Z"
                                    fill="#0081E0"></path>
                            </g>
                        </g>
                        <defs>
                            <clipPath id="clip0_1_63">
                                <rect width="25" height="25" fill="white"></rect>
                            </clipPath>
                            <clipPath id="clip1_1_63">
                                <rect width="25" height="25" fill="white"></rect>
                            </clipPath>
                        </defs>
                    </svg>
                </button>
            </div>
        </div>
    </>
}