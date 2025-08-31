// Settings
// Imports

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

// Components

import { useContextState } from "@/components/Layout";

// Icons

import IconChrome from "@/app/icons/Chrome";
import IconSafari from "@/app/icons/Safari";

// Data

const data = {
    UID: 501643,
    username: "Andrey",
    name: "Андрей Криптов",
    email: "username@gmail.com",
    avatar: "/Images/header/ava.png",
    registrationDate: "2025-05-10T12:53:00",
    lastLogin: "AndreyPC @ 192.168.0.1",
    lastPasswordChange: "01.05.2025 23:59",
    "2FA": false,
    "Telegram": 791604164,
    Sessions: [
        {
            id: 1,
            current: true,
            ip: "1.2.3.4",
            browser: "Chrome",
            lastLogin: "05.05.2025 11:59",
        },
        {
            id: 2,
            current: false,
            ip: "2.3.4.5",
            browser: "Safari",
            lastLogin: "05.04.2025 11:59",
        },
        {
            id: 3,
            current: false,
            ip: "2.3.4.5",
            browser: "Unknown Browser",
            lastLogin: "05.04.2025 11:59",
        }
    ]
}

// Content

export default function Settings() {
    // Variables

    const { lang } = useContextState();

    // Modals

    const [modal2FA, setModal2FA] = useState(false);
    const [modalCode, setModalCode] = useState(false);
    const [modalEmail, setModalEmail] = useState(false);
    const [modalPassword, setModalPassword] = useState(false);

    // Passwords

    const [password, setPassword] = useState("");
    const [passwordRepeat, setPasswordRepeat] = useState("");
    const [passwordStatus, setPasswordStatus] = useState(false);

    // Scroll

    useEffect(() => {
        if (modal2FA || modalCode || modalEmail || modalPassword) document.body.style.overflow = "hidden";
        else document.body.style.overflow = "visible";
    }, [modal2FA, modalCode, modalEmail, modalPassword]);

    // Password

    useEffect(() => {
        const isSecure =
            password.length >= 8 &&
            /\d/.test(password) &&
            /[a-zA-Z]/.test(password) &&
            /[!@#$%^&*(),.?":{}|<>_\-\\\/[\]=+;`~]/.test(password);

        setPasswordStatus(isSecure);
    }, [password]);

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
                            <li className="pagination__item">
                                <span className="pagination__item-link">{lang == "ru" ? "Настройки" : "Settings"}</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <section className="page__settings">
                <div className="settings__container container">
                    <div className="settings__inner">
                        <h1 className="settings__title title-h1">{lang == "ru" ? "Настройки" : "Settings"}</h1>
                        <div className="settings__profile">
                            <div className="settings__profile-left">
                                <div className="settings__profile-icon">
                                    <img src={data.avatar} alt="ava" />
                                </div>
                                <div className="settings__profile-cotent">
                                    <span className="settings__profile-name">{data.username}</span>
                                    <div className="settings__profile-uid-row">
                                        <span className="settings__profile-uid">
                                            {lang == "ru" ? "Ваш UID:" : "Your UID:"} <span className="settings__profile-uid-value value-copy">{data.UID}</span>
                                        </span>
                                        <button
                                            type="button"
                                            className="settings__profile-uid-btn btn-copy"
                                            onClick={() => navigator.clipboard.writeText("501643")}>
                                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M12.668 3.16665V12.6666C12.668 13.0866 12.5012 13.4893 12.2042 13.7862C11.9073 14.0832 11.5046 14.25 11.0846 14.25H4.7513C4.33138 14.25 3.92865 14.0832 3.63172 13.7862C3.33478 13.4893 3.16797 13.0866 3.16797 12.6666V5.73323C3.16799 5.5223 3.21017 5.3135 3.29201 5.11909C3.37385 4.92468 3.49371 4.74859 3.64455 4.60115L6.26893 2.03456C6.56472 1.74533 6.96197 1.58336 7.37568 1.58331H11.0846C11.5046 1.58331 11.9073 1.75013 12.2042 2.04706C12.5012 2.34399 12.668 2.74672 12.668 3.16665Z"
                                                    stroke="#0079EC" strokeWidth="1.33" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                                <path
                                                    d="M6.33398 14.25V15.8333C6.33398 16.2532 6.5008 16.6559 6.79773 16.9529C7.09466 17.2498 7.49739 17.4166 7.91732 17.4166H14.2507C14.6706 17.4166 15.0733 17.2498 15.3702 16.9529C15.6672 16.6559 15.834 16.2532 15.834 15.8333V7.12496C15.834 6.70503 15.6672 6.30231 15.3702 6.00537C15.0733 5.70844 14.6706 5.54163 14.2507 5.54163H12.6673"
                                                    stroke="#0079EC" strokeWidth="1.33" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="settings__profile-right">
                                <button className="settings__profile-change btn-main" type="button">
                                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M3.625 15C3.17812 15 2.79571 14.8367 2.47775 14.51C2.15979 14.1834 2.00054 13.7903 2 13.3307V11.6613C2 11.4248 2.078 11.2267 2.234 11.067C2.39 10.9073 2.58283 10.8272 2.8125 10.8266C3.04217 10.8261 3.23527 10.9062 3.39181 11.067C3.54835 11.2278 3.62608 11.4259 3.625 11.6613V13.3307H13.375V11.6613C13.375 11.4248 13.453 11.2267 13.609 11.067C13.765 10.9073 13.9578 10.8272 14.1875 10.8266C14.4172 10.8261 14.6103 10.9062 14.7668 11.067C14.9233 11.2278 15.0011 11.4259 15 11.6613V13.3307C15 13.7897 14.841 14.1829 14.5231 14.51C14.2051 14.8372 13.8224 15.0006 13.375 15H3.625ZM7.6875 4.85876L6.16406 6.42376C6.00156 6.5907 5.80873 6.67083 5.58556 6.66415C5.36239 6.65747 5.16929 6.57039 5.00625 6.4029C4.85729 6.23596 4.77929 6.04121 4.77225 5.81863C4.76521 5.59605 4.84321 5.40129 5.00625 5.23436L7.93125 2.22955C8.0125 2.14608 8.10052 2.0871 8.19531 2.0526C8.2901 2.0181 8.39166 2.00057 8.49999 2.00001C8.60833 1.99946 8.70989 2.01698 8.80468 2.0526C8.89947 2.08821 8.98749 2.14719 9.06874 2.22955L11.9937 5.23436C12.1562 5.40129 12.2342 5.59605 12.2277 5.81863C12.2212 6.04121 12.1432 6.23596 11.9937 6.4029C11.8312 6.56983 11.6384 6.65691 11.4152 6.66415C11.1921 6.67138 10.999 6.59125 10.8359 6.42376L9.31249 4.85876V10.8266C9.31249 11.0631 9.23449 11.2615 9.07849 11.4218C8.92249 11.582 8.72966 11.6619 8.49999 11.6613C8.27033 11.6608 8.0775 11.5806 7.9215 11.4209C7.7655 11.2612 7.6875 11.0631 7.6875 10.8266V4.85876Z"
                                            fill="white" />
                                    </svg>
                                    {lang == "ru" ? "Изменить" : "Change"}
                                </button>
                                <button className="settings__profile-delete btn-transp" type="button">
                                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M3.48192 4.2521C3.57467 4.24434 3.66803 4.25493 3.75669 4.28327C3.84534 4.31161 3.92754 4.35715 3.99859 4.41727C4.06963 4.4774 4.12813 4.55094 4.17074 4.63368C4.21335 4.71643 4.23924 4.80676 4.24692 4.89952L4.84829 12.1585C4.87762 12.5128 5.03905 12.8431 5.30056 13.0838C5.56206 13.3246 5.90453 13.4583 6.26 13.4583H10.7381C11.0936 13.4583 11.436 13.3246 11.6975 13.0838C11.959 12.8431 12.1205 12.5128 12.1498 12.1585L12.7519 4.89952C12.7692 4.71368 12.8592 4.5422 13.0023 4.42235C13.1453 4.30249 13.3299 4.24394 13.5159 4.25944C13.7019 4.27493 13.8743 4.3632 13.9956 4.50508C14.1168 4.64695 14.1772 4.83096 14.1636 5.0171L13.5615 12.2754C13.5029 12.9838 13.1801 13.6443 12.6572 14.1258C12.1344 14.6073 11.4496 14.8747 10.7388 14.875H6.26071C5.54965 14.8751 4.86454 14.6078 4.34138 14.1263C3.81821 13.6447 3.49525 12.984 3.43658 12.2754L2.8345 5.0171C2.82674 4.92435 2.83733 4.83098 2.86567 4.74233C2.89401 4.65368 2.93955 4.57148 2.99967 4.50043C3.0598 4.42939 3.13333 4.37089 3.21608 4.32828C3.29883 4.28567 3.38916 4.25978 3.48192 4.2521Z"
                                            fill="white" fillOpacity="0.5" />
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M2.125 4.95833C2.125 4.77047 2.19963 4.5903 2.33247 4.45747C2.4653 4.32463 2.64547 4.25 2.83333 4.25H14.1667C14.3545 4.25 14.5347 4.32463 14.6675 4.45747C14.8004 4.5903 14.875 4.77047 14.875 4.95833C14.875 5.14619 14.8004 5.32636 14.6675 5.4592C14.5347 5.59204 14.3545 5.66667 14.1667 5.66667H2.83333C2.64547 5.66667 2.4653 5.59204 2.33247 5.4592C2.19963 5.32636 2.125 5.14619 2.125 4.95833ZM7.08333 6.375C7.27119 6.375 7.45136 6.44963 7.5842 6.58247C7.71704 6.7153 7.79167 6.89547 7.79167 7.08333V11.3333C7.79167 11.5212 7.71704 11.7014 7.5842 11.8342C7.45136 11.967 7.27119 12.0417 7.08333 12.0417C6.89547 12.0417 6.7153 11.967 6.58247 11.8342C6.44963 11.7014 6.375 11.5212 6.375 11.3333V7.08333C6.375 6.89547 6.44963 6.7153 6.58247 6.58247C6.7153 6.44963 6.89547 6.375 7.08333 6.375ZM9.91667 6.375C10.1045 6.375 10.2847 6.44963 10.4175 6.58247C10.5504 6.7153 10.625 6.89547 10.625 7.08333V9.91667C10.625 10.1045 10.5504 10.2847 10.4175 10.4175C10.2847 10.5504 10.1045 10.625 9.91667 10.625C9.7288 10.625 9.54864 10.5504 9.4158 10.4175C9.28296 10.2847 9.20833 10.1045 9.20833 9.91667V7.08333C9.20833 6.89547 9.28296 6.7153 9.4158 6.58247C9.54864 6.44963 9.7288 6.375 9.91667 6.375Z"
                                            fill="white" fillOpacity="0.5" />
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M7.39652 3.54167C7.24792 3.54178 7.10311 3.58863 6.9826 3.67558C6.86209 3.76253 6.77198 3.88518 6.72502 4.02617L6.33969 5.18217C6.28032 5.36045 6.15257 5.50784 5.98453 5.59193C5.81649 5.67602 5.62193 5.68991 5.44365 5.63054C5.26537 5.57118 5.11797 5.44342 5.03388 5.27538C4.9498 5.10734 4.93591 4.91278 4.99527 4.7345L5.38061 3.57779C5.52168 3.15473 5.79228 2.78677 6.15409 2.52603C6.51589 2.26529 6.95056 2.12499 7.39652 2.125H9.6044C10.0504 2.12499 10.485 2.26529 10.8468 2.52603C11.2086 2.78677 11.4792 3.15473 11.6203 3.57779L12.0064 4.7345C12.0357 4.82278 12.0475 4.91598 12.0408 5.00878C12.0342 5.10159 12.0094 5.19218 11.9677 5.27538C11.9261 5.35859 11.8685 5.43278 11.7982 5.49372C11.7279 5.55465 11.6463 5.60115 11.558 5.63054C11.4697 5.65994 11.3765 5.67165 11.2837 5.66503C11.1909 5.65841 11.1003 5.63357 11.0171 5.59193C10.8491 5.50784 10.7213 5.36045 10.6619 5.18217L10.2766 4.02617C10.2297 3.88529 10.1397 3.76272 10.0193 3.67578C9.89894 3.58884 9.7543 3.54193 9.60581 3.54167H7.39794H7.39652Z"
                                            fill="white" fillOpacity="0.5" />
                                    </svg>
                                    {lang == "ru" ? "Удалить" : "Delete"}
                                </button>
                            </div>
                        </div>
                        <div className="settings__content">
                            <div className="settings__info">
                                <div className="settings__info-head">
                                    <h4 className="settings__info-title">{lang == "ru" ? "Общая информация" : "General information"}</h4>
                                    <button className="settings__info-change" type="button">
                                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M11.5018 1.82432C11.7429 1.58311 12.0293 1.39176 12.3444 1.26121C12.6595 1.13065 12.9973 1.06344 13.3384 1.06342C13.6795 1.06339 14.0172 1.13055 14.3324 1.26106C14.6475 1.39157 14.9339 1.58288 15.1751 1.82405C15.4163 2.06523 15.6076 2.35156 15.7382 2.66668C15.8688 2.98181 15.936 3.31956 15.936 3.66066C15.936 4.00176 15.8689 4.33953 15.7383 4.65467C15.6078 4.96982 15.4165 5.25617 15.1754 5.49738L14.6962 5.97604L11.0231 2.30298L11.5018 1.82432ZM10.2719 3.05469L2.31486 11.0128C2.04695 11.2806 1.8621 11.62 1.78255 11.9903L1.07439 15.2947C1.05571 15.3815 1.05908 15.4716 1.08419 15.5567C1.10929 15.6418 1.15533 15.7193 1.2181 15.7821C1.28087 15.8449 1.35837 15.8909 1.44351 15.916C1.52865 15.9411 1.61873 15.9445 1.70551 15.9258L5.00989 15.2177C5.3802 15.1381 5.71965 14.9533 5.98739 14.6854L13.9455 6.72723L10.2719 3.05469Z"
                                                fill="#0079EC" />
                                        </svg>
                                        {lang == "ru" ? "Изменить" : "Change"}
                                    </button>
                                </div>
                                <dl className="settings__info-list">
                                    <dt className="settings__info-name">{lang == "ru" ? "UID" : "UID"}</dt>
                                    <dd className="settings__info-desc">
                                        <span className="value-copy">{data.UID}</span>
                                        <button
                                            type="button"
                                            className="btn-copy"
                                            onClick={() => navigator.clipboard.writeText(data.UID.toString())}>
                                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M12.668 3.16665V12.6666C12.668 13.0866 12.5012 13.4893 12.2042 13.7862C11.9073 14.0832 11.5046 14.25 11.0846 14.25H4.7513C4.33138 14.25 3.92865 14.0832 3.63172 13.7862C3.33478 13.4893 3.16797 13.0866 3.16797 12.6666V5.73323C3.16799 5.5223 3.21017 5.3135 3.29201 5.11909C3.37385 4.92468 3.49371 4.74859 3.64455 4.60115L6.26893 2.03456C6.56472 1.74533 6.96197 1.58336 7.37568 1.58331H11.0846C11.5046 1.58331 11.9073 1.75013 12.2042 2.04706C12.5012 2.34399 12.668 2.74672 12.668 3.16665Z"
                                                    stroke="#0079EC" strokeWidth="1.33" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                                <path
                                                    d="M6.33398 14.25V15.8333C6.33398 16.2532 6.5008 16.6559 6.79773 16.9529C7.09466 17.2498 7.49739 17.4166 7.91732 17.4166H14.2507C14.6706 17.4166 15.0733 17.2498 15.3702 16.9529C15.6672 16.6559 15.834 16.2532 15.834 15.8333V7.12496C15.834 6.70503 15.6672 6.30231 15.3702 6.00537C15.0733 5.70844 14.6706 5.54163 14.2507 5.54163H12.6673"
                                                    stroke="#0079EC" strokeWidth="1.33" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </dd>
                                </dl>
                                <dl className="settings__info-list">
                                    <dt className="settings__info-name">{lang == "ru" ? "Как к вам обращаться" : "How to address you"}</dt>
                                    <dd className="settings__info-desc">{data.name}</dd>
                                </dl>
                                <dl className="settings__info-list">
                                    <dt className="settings__info-name">{lang == "ru" ? "Имя пользователя" : "Username"}</dt>
                                    <dd className="settings__info-desc">{data.username}</dd>
                                </dl>
                                <dl className="settings__info-list">
                                    <dt className="settings__info-name">{lang == "ru" ? "Дата регистрации" : "Registration date"}</dt>
                                    <dd className="settings__info-desc">
                                        {(() => {
                                            const date = new Date(data.registrationDate);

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
                                    </dd>
                                </dl>
                                <dl className="settings__info-list">
                                    <dt className="settings__info-name">{lang == "ru" ? "Последняя авторизация" : "Last login"}</dt>
                                    <dd className="settings__info-desc">{data.lastLogin}</dd>
                                </dl>
                            </div>
                            <div className="settings__security">
                                <div className="settings__security-head">
                                    <h4 className="settings__security-title">{lang == "ru" ? "Безопасность" : "Security"}</h4>
                                    <span
                                        className="settings__security-lvl"
                                        style={{
                                            color: !data["2FA"] || data.Telegram ? "#76b80d" : "#f7931a",
                                            background: data["2FA"] || data.Telegram ? "#76b80d1a" : "#f7931a1a"
                                        }}>
                                        {data["2FA"] || data.Telegram
                                            ? lang == "ru" ? "Высокий уровень" : "High level"
                                            : lang == "ru" ? "Средний уровень" : "Medium level"}
                                    </span>
                                </div>
                                <div className="settings__security-rows">
                                    <div className="settings__security-row">
                                        <div className="settings__security-row-left">
                                            <svg width="50" height="50" viewBox="0 0 50 50" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <rect width="50" height="50" rx="10" fill="#111111" />
                                                <path
                                                    d="M37.7494 22.1667H25.9202C25.3366 20.5099 24.2533 19.075 22.8196 18.06C21.3859 17.045 19.6726 16.4999 17.916 16.5C13.2268 16.5 9.41602 20.3108 9.41602 25C9.41602 29.6892 13.2268 33.5 17.916 33.5C19.6726 33.5001 21.3859 32.955 22.8196 31.94C24.2533 30.925 25.3366 29.4901 25.9202 27.8333H26.416L29.2493 30.6667L32.0827 27.8333L34.916 30.6667L40.5827 24.9433L37.7494 22.1667ZM17.916 29.25C15.5785 29.25 13.666 27.3375 13.666 25C13.666 22.6625 15.5785 20.75 17.916 20.75C20.2535 20.75 22.166 22.6625 22.166 25C22.166 27.3375 20.2535 29.25 17.916 29.25Z"
                                                    fill="#0079EC" />
                                            </svg>
                                            <div className="settings__security-row-cotent">
                                                <span className="settings__security-row-name">{lang == "ru" ? "Пароль" : "Password"}</span>
                                                <span className="settings__security-row-desc">{lang == "ru" ? "Последние изменение" : "Last change"} {data.lastPasswordChange}</span>
                                            </div>
                                        </div>
                                        <div className="settings__security-row-right">
                                            <button
                                                type="button"
                                                onClick={() => setModalPassword(true)}
                                                className="settings__security-row-btn-pass btn-transp">
                                                {lang == "ru" ? "Изменить" : "Change"}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="settings__security-row">
                                        <div className="settings__security-row-left">
                                            <svg width="50" height="50" viewBox="0 0 50 50" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <rect y="6.10352e-05" width="50" height="50" rx="10" fill="#111111" />
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                    d="M15.084 36.3334C13.9568 36.3334 12.8758 35.8856 12.0788 35.0886C11.2818 34.2916 10.834 33.2106 10.834 32.0834V17.9167C10.834 16.7896 11.2818 15.7086 12.0788 14.9115C12.8758 14.1145 13.9568 13.6667 15.084 13.6667H34.9173C36.0445 13.6667 37.1255 14.1145 37.9225 14.9115C38.7196 15.7086 39.1673 16.7896 39.1673 17.9167V32.0834C39.1673 33.2106 38.7196 34.2916 37.9225 35.0886C37.1255 35.8856 36.0445 36.3334 34.9173 36.3334H15.084ZM18.8027 19.6451C18.6584 19.5219 18.4908 19.4289 18.3099 19.3717C18.129 19.3145 17.9384 19.2942 17.7495 19.312C17.5605 19.3299 17.3771 19.3855 17.2101 19.4756C17.0431 19.5657 16.8959 19.6885 16.7773 19.8366C16.6586 19.9847 16.5709 20.1551 16.5194 20.3377C16.4678 20.5203 16.4535 20.7115 16.4773 20.8997C16.501 21.088 16.5624 21.2696 16.6576 21.4337C16.7529 21.5978 16.8802 21.7411 17.0319 21.8551L22.3444 26.1065C23.0982 26.71 24.035 27.0388 25.0007 27.0388C25.9663 27.0388 26.9031 26.71 27.6569 26.1065L32.9694 21.8565C33.1147 21.7402 33.2357 21.5965 33.3254 21.4334C33.4151 21.2704 33.4719 21.0913 33.4924 20.9064C33.5129 20.7214 33.4968 20.5342 33.445 20.3555C33.3932 20.1767 33.3067 20.01 33.1904 19.8647C33.0741 19.7194 32.9304 19.5984 32.7673 19.5087C32.6043 19.4189 32.4252 19.3622 32.2403 19.3416C32.0553 19.3211 31.8681 19.3372 31.6894 19.3891C31.5106 19.4409 31.3439 19.5274 31.1986 19.6437L25.8861 23.8937C25.6348 24.0948 25.3225 24.2044 25.0007 24.2044C24.6788 24.2044 24.3665 24.0948 24.1152 23.8937L18.8027 19.6451Z"
                                                    fill="#0079EC" />
                                            </svg>
                                            <div className="settings__security-row-cotent">
                                                <span className="settings__security-row-name">{lang == "ru" ? "Получать коды на почту" : "Receive codes by email"}</span>
                                                <span className="settings__security-row-desc">{lang == "ru" ? "Письма будут приходить на " : "Messages will come to "}
                                                    <span className="settings__security-row-desc-value">{data.email}</span></span>
                                            </div>
                                        </div>
                                        <div className="settings__security-row-right">
                                            <button
                                                type="button"
                                                onClick={() => setModalEmail(true)}
                                                className="settings__security-row-btn-email btn-transp">
                                                {lang == "ru" ? "Изменить" : "Change"}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="settings__security-row">
                                        <div className="settings__security-row-left">
                                            <svg width="50" height="50" viewBox="0 0 50 50" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <rect y="0.00012207" width="50" height="50" rx="10" fill="#111111" />
                                                <path
                                                    d="M17.9167 30.6668H12.25L17.1658 24.0651C17.4677 23.7332 17.6865 23.3344 17.8041 22.9015C17.9218 22.4686 17.9349 22.0139 17.8425 21.5749C17.7501 21.1358 17.5547 20.7251 17.2725 20.3763C16.9903 20.0275 16.6294 19.7508 16.2193 19.5688C15.8092 19.3868 15.3618 19.3048 14.9138 19.3295C14.4659 19.3542 14.0302 19.485 13.6427 19.711C13.2551 19.937 12.9268 20.2518 12.6846 20.6294C12.4425 21.0071 12.2936 21.4369 12.25 21.8834M22.1667 30.6668V19.3334H27.8333M22.1667 25.0001H26.4167M32.0833 30.6668V22.1668C32.0833 21.4153 32.3818 20.6947 32.9132 20.1633C33.4446 19.632 34.1652 19.3334 34.9167 19.3334C35.6681 19.3334 36.3888 19.632 36.9201 20.1633C37.4515 20.6947 37.75 21.4153 37.75 22.1668V30.6668M32.0833 26.4168H37.75"
                                                    stroke="#0079EC" strokeWidth="2.83333" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                            </svg>
                                            <div className="settings__security-row-cotent">
                                                <span className="settings__security-row-name">{lang == "ru" ? "Двухфакторная аутентификация" : "Two-factor authentication"}
                                                    (2FA)</span>
                                                <span className="settings__security-row-desc">{lang == "ru" ? "Не подключено" : "Not connected"}</span>
                                            </div>
                                        </div>
                                        <div className="settings__security-row-right">
                                            <button
                                                type="button"
                                                onClick={() => setModal2FA(true)}
                                                className={`settings__security-row-btn-2fa ${!data["2FA"] ? "btn-main" : "btn-transp"}`}>
                                                {data["2FA"]
                                                    ? lang == "ru" ? "Изменить" : "Change"
                                                    : lang == "ru" ? "Подключить" : "Connect"}
                                            </button>
                                        </div>
                                    </div>
                                    <div className="settings__security-row">
                                        <div className="settings__security-row-left">
                                            <svg width="50" height="50" viewBox="0 0 50 50" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <rect y="0.000183105" width="50" height="50" rx="10" fill="#111111" />
                                                <g clipPath="url(#clip0_1_2193)">
                                                    <path
                                                        d="M25 8.00018C20.4923 8.00018 16.1653 9.79236 12.9805 12.9793C9.79236 16.1676 8.00091 20.4914 8 25.0002C8 29.507 9.79297 33.8341 12.9805 37.021C16.1653 40.208 20.4923 42.0002 25 42.0002C29.5077 42.0002 33.8347 40.208 37.0195 37.021C40.207 33.8341 42 29.507 42 25.0002C42 20.4933 40.207 16.1663 37.0195 12.9793C33.8347 9.79236 29.5077 8.00018 25 8.00018Z"
                                                        fill="#0079EC" />
                                                    <path
                                                        d="M15.6947 24.8206C20.6513 22.6616 23.9556 21.2382 25.6078 20.5504C30.3306 18.5867 31.3108 18.2456 31.951 18.234C32.0917 18.2318 32.4052 18.2666 32.6097 18.4319C32.7797 18.5714 32.8275 18.76 32.8514 18.8924C32.8727 19.0247 32.9019 19.3262 32.878 19.5615C32.623 22.2496 31.5153 28.7729 30.9522 31.7837C30.7158 33.0577 30.2456 33.4848 29.7914 33.5265C28.8033 33.6173 28.0542 32.8741 27.098 32.2475C25.6025 31.2665 24.7578 30.6561 23.3049 29.6991C21.6261 28.593 22.7152 27.985 23.6714 26.9916C23.9211 26.7315 28.272 22.775 28.3544 22.4162C28.365 22.3713 28.3756 22.2039 28.2747 22.1158C28.1764 22.0273 28.0303 22.0576 27.9241 22.0815C27.7727 22.1155 25.3847 23.6954 20.7522 26.821C20.0749 27.2869 19.4613 27.5141 18.9088 27.5021C18.3031 27.4891 17.1344 27.1589 16.2658 26.8768C15.2033 26.5307 14.356 26.3477 14.4303 25.7599C14.4675 25.4539 14.8899 25.1407 15.6947 24.8206Z"
                                                        fill="#111111" />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_1_2193">
                                                        <rect width="34" height="34" fill="white"
                                                            transform="translate(8 8.00018)" />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                            <div className="settings__security-row-cotent">
                                                <span className="settings__security-row-name">{lang == "ru" ? "Одноразовые коды в Telegram" : "One-time codes in Telegram"}</span>
                                                <span className="settings__security-row-desc">
                                                    {data.Telegram
                                                        ? lang == "ru"
                                                            ? <> Подключено: <span
                                                                className="settings__security-row-desc-value">{data.Telegram}</span></>
                                                            : <>Connected: <span
                                                                className="settings__security-row-desc-value">{data.Telegram}</span></>
                                                        : lang == "ru" ? "Не подключено" : "Not connected"}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="settings__security-row-right">
                                            <button className={`settings__security-row-btn-tg ${!data.Telegram ? "btn-main" : "btn-transp"}`} type="button">
                                                {data.Telegram
                                                    ? lang == "ru" ? "Изменить" : "Change"
                                                    : lang == "ru" ? "Подключить" : "Connect"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="settings__sessions">
                            <div className="settings__sessions-head">
                                <h4 className="settings__sessions-title">
                                    {lang == "ru" ? "Активные сессии" : "Active sessions"} <span className="settings__sessions-value">{data.Sessions.length}</span>
                                </h4>
                                <button className="settings__sessions-head-btn btn-main" type="button">
                                    {lang == "ru" ? "Завершить все сессии, кроме этой" : "End all sessions except this one"}
                                </button>
                            </div>
                            <div className="settings__sessions-rows">
                                {data.Sessions.map(session => <div className="settings__sessions-row" key={session.id}>
                                    <div className="settings__sessions-row-left">
                                        {session.browser == "Chrome"
                                            ? <IconChrome />
                                            : session.browser == "Safari"
                                                ? <IconSafari /> : <></>}
                                        <div className="settings__sessions-row-content">
                                            <span className="settings__sessions-row-name">{session.ip} @ {session.browser}</span>
                                            <span className="settings__sessions-row-desc">{lang == "ru" ? "Последний визит" : "Last visit"} {session.lastLogin}</span>
                                        </div>
                                    </div>
                                    <div className="settings__sessions-row-right">
                                        {session.current
                                            ? <button className="settings__sessions-row-current" type="button">
                                                {lang == "ru" ? "Текущая сессия" : "Current session"}
                                            </button>
                                            : <button className="settings__sessions-row-complete btn-transp" type="button">
                                                {lang == "ru" ? "Завершить сессию" : "End session"}
                                            </button>}
                                    </div>
                                </div>)}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <div className={modalPassword ? "modal modal-password modal--visible" : "modal modal-password"}>
            <div className="modal__window">
                <button
                    type="button"
                    className="modal__btn-close"
                    onClick={() => setModalPassword(false)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
                            fill="white" fillOpacity="0.35" />
                    </svg>
                </button>
                <h3 className="modal__title">{lang == "ru" ? "Изменение пароля" : "Change password"}</h3>
                <form action="#" className="modal-form">
                    <label className="modal-form__label">
                        <span className="modal-form__name">{lang == "ru" ? "Старый пароль" : "Old password"}</span>
                        <div className="modal-form__row">
                            <div className="modal-form__row-left">
                                <input
                                    type="text"
                                    name="password"
                                    className="modal-form__input"
                                    placeholder={lang == "ru" ? "qwerty123456" : "qwerty123456"} />
                            </div>
                            <div className="modal-form__row-right"></div>
                        </div>
                    </label>
                    <label className="modal-form__label">
                        <span className="modal-form__name">{lang == "ru" ? "Новый пароль" : "New password"}</span>
                        <div className="modal-form__row">
                            <div className="modal-form__row-left" style={{ width: "100%", justifyContent: "space-between" }}>
                                <input
                                    required
                                    type="text"
                                    minLength={8}
                                    value={password}
                                    name="new-password"
                                    className="modal-form__input"
                                    placeholder="MegaSuperT0pParol’123"
                                    onInput={e => setPassword(e.currentTarget.value)} />

                                <span className={`modal-form__row-pass-status ${!passwordStatus ? "red" : ""}`}>
                                    {passwordStatus
                                        ? lang == "ru"
                                            ? "Надежный пароль"
                                            : "Secure password"
                                        : lang == "ru"
                                            ? "Ненадежный пароль"
                                            : "Unsecure password"}
                                </span>
                            </div>
                            <div className="modal-form__row-right">
                                <button
                                    type="button"
                                    className="modal-form__row-btn-pass"
                                    onClick={() => {
                                        // Variables

                                        const lower = "abcdefghijklmnopqrstuvwxyz";
                                        const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
                                        const digits = "0123456789";
                                        const specials = "!@#$%^&*()_+-=[]{}|;:,.<>?";
                                        const all = lower + upper + digits + specials;

                                        // Generation

                                        const generatedPassword = ((length = 12) => {
                                            const newPassword = [
                                                lower.charAt(Math.floor(Math.random() * lower.length)),
                                                upper.charAt(Math.floor(Math.random() * upper.length)),
                                                digits.charAt(Math.floor(Math.random() * digits.length)),
                                                specials.charAt(Math.floor(Math.random() * specials.length)),
                                            ];

                                            for (let i = newPassword.length; i < length; ++i) newPassword.push(all.charAt(Math.floor(Math.random() * all.length)));
                                            for (let i = newPassword.length - 1; i > 0; i--) {
                                                const j = Math.floor(Math.random() * (i + 1));
                                                [newPassword[i], newPassword[j]] = [newPassword[j], newPassword[i]];
                                            }

                                            return newPassword.join("");
                                        })();

                                        setPassword(generatedPassword);
                                        setPasswordRepeat(generatedPassword);
                                    }}>
                                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path fillRule="evenodd" clipRule="evenodd"
                                            d="M14.25 2.375C14.8558 2.37497 15.4387 2.60642 15.8795 3.02202C16.3202 3.43761 16.5855 4.00592 16.621 4.61067L16.625 4.75V14.25C16.625 14.8558 16.3936 15.4387 15.978 15.8795C15.5624 16.3202 14.9941 16.5855 14.3893 16.621L14.25 16.625H4.75C4.14421 16.625 3.5613 16.3936 3.12054 15.978C2.67979 15.5624 2.4145 14.9941 2.37896 14.3893L2.375 14.25V4.75C2.37497 4.14421 2.60642 3.5613 3.02202 3.12054C3.43761 2.67979 4.00592 2.4145 4.61067 2.37896L4.75 2.375H14.25ZM6.72917 11.0833C6.43397 11.0833 6.14936 11.1933 5.93084 11.3918C5.71231 11.5903 5.57555 11.863 5.54721 12.1568L5.54167 12.2708L5.54721 12.3928C5.57569 12.6865 5.71251 12.9591 5.93102 13.1574C6.14953 13.3558 6.43406 13.4657 6.72917 13.4657C7.02427 13.4657 7.30881 13.3558 7.52732 13.1574C7.74582 12.9591 7.88265 12.6865 7.91113 12.3928L7.91667 12.2788L7.91113 12.1568C7.88279 11.863 7.74602 11.5903 7.5275 11.3918C7.30898 11.1933 7.02437 11.0833 6.72917 11.0833ZM12.2708 11.0833C11.9756 11.0833 11.691 11.1933 11.4725 11.3918C11.254 11.5903 11.1172 11.863 11.0889 12.1568L11.0833 12.2788C11.0835 12.5837 11.201 12.8769 11.4114 13.0976C11.6219 13.3183 11.9092 13.4496 12.2138 13.4643C12.5184 13.4789 12.8169 13.3758 13.0476 13.1764C13.2783 12.9769 13.4234 12.6963 13.4528 12.3928L13.4583 12.2708C13.4583 11.9559 13.3332 11.6538 13.1105 11.4311C12.8878 11.2084 12.5858 11.0833 12.2708 11.0833ZM9.5 8.3125C9.2048 8.31251 8.92019 8.42248 8.70167 8.62095C8.48315 8.81942 8.34638 9.09216 8.31804 9.386L8.3125 9.50792C8.31265 9.81288 8.43012 10.1061 8.64057 10.3268C8.85102 10.5475 9.13832 10.6788 9.44293 10.6935C9.74754 10.7081 10.0461 10.605 10.2768 10.4055C10.5075 10.206 10.6525 9.92546 10.682 9.62192L10.6875 9.5C10.6875 9.18506 10.5624 8.88301 10.3397 8.66031C10.117 8.43761 9.81494 8.3125 9.5 8.3125ZM6.72917 5.54167C6.43397 5.54168 6.14936 5.65164 5.93084 5.85012C5.71231 6.04859 5.57555 6.32133 5.54721 6.61517L5.54167 6.72917L5.54721 6.85108C5.57569 7.14481 5.71251 7.41742 5.93102 7.61576C6.14953 7.81411 6.43406 7.92399 6.72917 7.92399C7.02427 7.92399 7.30881 7.81411 7.52732 7.61576C7.74582 7.41742 7.88265 7.14481 7.91113 6.85108L7.91667 6.73708L7.91113 6.61517C7.88279 6.32133 7.74602 6.04859 7.5275 5.85012C7.30898 5.65164 7.02437 5.54168 6.72917 5.54167ZM12.2708 5.54167C11.9756 5.54168 11.691 5.65164 11.4725 5.85012C11.254 6.04859 11.1172 6.32133 11.0889 6.61517L11.0833 6.73708C11.0835 7.04205 11.201 7.33526 11.4114 7.55597C11.6219 7.77668 11.9092 7.90797 12.2138 7.92262C12.5184 7.93728 12.8169 7.83418 13.0476 7.63469C13.2783 7.43521 13.4234 7.15462 13.4528 6.85108L13.4583 6.72917C13.4583 6.41422 13.3332 6.11218 13.1105 5.88948C12.8878 5.66678 12.5858 5.54167 12.2708 5.54167Z"
                                            fill="#0079EC" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </label>
                    <label className="modal-form__label">
                        <span className="modal-form__name">{lang == "ru" ? "Повторите пароль" : "Repeat password"}</span>
                        <div className="modal-form__row">
                            <div className="modal-form__row-left">
                                <input
                                    required
                                    type="text"
                                    minLength={8}
                                    name="password"
                                    value={passwordRepeat}
                                    className="modal-form__input"
                                    placeholder="MegaSuperT0pParol’123"
                                    onInput={e => setPasswordRepeat(e.currentTarget.value)} />
                            </div>
                            <div className="modal-form__row-right">
                            </div>
                        </div>
                    </label>
                    <div className="modal-form__btns">
                        <button
                            type="button"
                            onClick={() => setModalPassword(false)}
                            className="modal-form__btn-submit btn-main">
                            {lang == "ru" ? "Изменить и сохранить" : "Change and save"}
                        </button>
                        <button
                            type="button"
                            onClick={() => setModalPassword(false)}
                            className="modal-form__btn-later btn-transp">
                            {lang == "ru" ? "Позже" : "Later"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
        <div className={modalEmail ? "modal modal-email modal--visible" : "modal modal-email"}>
            <div className="modal__window">
                <button
                    type="button"
                    className="modal__btn-close"
                    onClick={() => setModalEmail(false)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
                            fill="white" fillOpacity="0.35" />
                    </svg>
                </button>
                <h3 className="modal__title">{lang == "ru" ? "Получение кодов на почту" : "Receive codes by email"}</h3>
                <div className="modal__warning">
                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M9.50065 1.58325C5.13065 1.58325 1.58398 5.12992 1.58398 9.49992C1.58398 13.8699 5.13065 17.4166 9.50065 17.4166C13.8707 17.4166 17.4173 13.8699 17.4173 9.49992C17.4173 5.12992 13.8707 1.58325 9.50065 1.58325ZM10.2923 13.4583H8.70898V8.70825H10.2923V13.4583ZM10.2923 7.12492H8.70898V5.54159H10.2923V7.12492Z"
                            fill="#0079EC" />
                    </svg>
                    <p className="modal__warning-text">
                        {lang == "ru" ? "Вы уверены, что хотите получать письма с системными и важными уведомлениями, а так же письма с одноразовыми паролями для подтверждения авторизации на эту почту?" : "Are you sure you want to receive emails with system and important notifications, as well as one-time passwords for authorization on this email?"}
                    </p>
                </div>
                <form action="#" className="modal-form">
                    <label className="modal-form__label">
                        <span className="modal-form__name">{lang == "ru" ? "Ваша электронная почта" : "Your email"}</span>
                        <div className="modal-form__row">
                            <div className="modal-form__row-left">
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    defaultValue={data.email}
                                    className="modal-form__input"
                                    placeholder="username@gmail.com" />
                            </div>
                            <div className="modal-form__row-right"></div>
                        </div>
                    </label>
                    <div className="modal-form__btns">
                        <button
                            type="button"
                            onClick={() => setModalEmail(false)}
                            className="modal-form__btn-submit btn-main">
                            {lang == "ru" ? "Изменить сейчас" : "Change now"}
                        </button>
                        <button
                            type="button"
                            onClick={() => setModalEmail(false)}
                            className="modal-form__btn-later btn-black">
                            {lang == "ru" ? "Позже" : "Later"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
        <div className={modal2FA ? "modal modal-2fa modal--visible" : "modal modal-2fa"}>
            <div className="modal__window">
                <button
                    type="button"
                    className="modal__btn-close"
                    onClick={() => setModal2FA(false)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
                            fill="white" fillOpacity="0.35" />
                    </svg>
                </button>
                <h3 className="modal__title">{lang == "ru" ? "Отсканируйте код для 2FA" : "Scan the code for 2FA"}</h3>
                <div className="modal__warning modal__warning-yellow">
                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M9.50065 1.58325C5.13065 1.58325 1.58398 5.12992 1.58398 9.49992C1.58398 13.8699 5.13065 17.4166 9.50065 17.4166C13.8707 17.4166 17.4173 13.8699 17.4173 9.49992C17.4173 5.12992 13.8707 1.58325 9.50065 1.58325ZM10.2923 13.4583H8.70898V8.70825H10.2923V13.4583ZM10.2923 7.12492H8.70898V5.54159H10.2923V7.12492Z"
                            fill="#F7931A" />
                    </svg>
                    <p className="modal__warning-text">
                        {lang == "ru" ? "Вы уверены, что хотите получать письма с системными и важными уведомлениями, а так же письма с одноразовыми паролями для подтверждения авторизации" : "Are you sure you want to receive emails with system and important notifications, as well as one-time passwords for authorization"}
                    </p>
                </div>
                <div className="modal__qr">
                    <div className="modal__qr-img">
                        <img src="/Images/qr.svg" alt="qr" className="modal__qr-image" />
                    </div>
                    <div className="modal__qr-row">
                        <span className="modal__qr-line"></span>
                        <span className="modal__qr-text">{lang == "ru" ? "или введите код вручную" : "or enter the code manually"}</span>
                        <span className="modal__qr-line"></span>
                    </div>
                </div>
                <form action="#" className="modal-form">
                    <label className="modal-form__label">
                        <span className="modal-form__name">{lang == "ru" ? "Введите код из приложения" : "Enter the code from the application"}</span>
                        <div className="modal-form__row">
                            <div className="modal-form__row-left">
                                <input type="text" name="code" placeholder="753 645" className="modal-form__input" />
                            </div>
                            <div className="modal-form__row-right"></div>
                        </div>
                    </label>
                    <div className="modal-form__btns">
                        <button
                            type="button"
                            className="modal-form__btn-submit btn-main"
                            onClick={() => {
                                setModal2FA(false);
                                setModalCode(true);
                            }}>
                            {lang == "ru" ? "Я отсканировал, продолжить" : "I scanned, continue"}
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M12.1166 4L10.9013 5.37877L13.7177 8.54371L2 8.55635L2.00172 10.501L13.6875 10.4884L10.9185 13.629L12.139 15L17 9.48687L12.1166 4Z"
                                    fill="white" />
                            </svg>
                        </button>
                        <button
                            type="button"
                            onClick={() => setModal2FA(false)}
                            className="modal-form__btn-later btn-black">
                            {lang == "ru" ? "Позже" : "Later"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
        <div className={modalCode ? "modal modal-code modal--visible" : "modal modal-code"}>
            <div className="modal__window">
                <button
                    type="button"
                    className="modal__btn-close"
                    onClick={() => setModalCode(false)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"
                            fill="white" fillOpacity="0.35" />
                    </svg>
                </button>
                <h3 className="modal__title">{lang == "ru" ? "Введите код из приложения" : "Enter the code from the application"}</h3>
                <div className="modal__warning">
                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M9.50065 1.58325C5.13065 1.58325 1.58398 5.12992 1.58398 9.49992C1.58398 13.8699 5.13065 17.4166 9.50065 17.4166C13.8707 17.4166 17.4173 13.8699 17.4173 9.49992C17.4173 5.12992 13.8707 1.58325 9.50065 1.58325ZM10.2923 13.4583H8.70898V8.70825H10.2923V13.4583ZM10.2923 7.12492H8.70898V5.54159H10.2923V7.12492Z"
                            fill="#0079EC" />
                    </svg>
                    <p className="modal__warning-text">
                        {lang == "ru" ? "Код обновляется каждую минуту, успевайте ввести актуальный" : "The code is updated every minute, hurry up and enter the current"}
                    </p>
                </div>
                <form action="#" className="modal-form">
                    <div className="modal-form-code">
                        <div className="modal-form-code__inputs">
                            <input
                                type="text"
                                maxLength={1}
                                name="code-1"
                                placeholder="0"
                                className="modal-form-code__input"
                                onInput={e => {
                                    const input = e.target as HTMLInputElement;
                                    input.value = input.value.replace(/[^0-9]/g, "");

                                    if (input.value.length == 1) {
                                        const nextInput = input.nextElementSibling as HTMLInputElement;
                                        if (nextInput) nextInput.focus();
                                    }
                                }} />

                            <input
                                type="text"
                                maxLength={1}
                                name="code-2"
                                placeholder="0"
                                className="modal-form-code__input"
                                onInput={e => {
                                    const input = e.target as HTMLInputElement;
                                    input.value = input.value.replace(/[^0-9]/g, "");

                                    if (input.value.length == 1) {
                                        const nextInput = input.nextElementSibling as HTMLInputElement;
                                        if (nextInput) nextInput.focus();
                                    }
                                }} />

                            <input
                                type="text"
                                maxLength={1}
                                name="code-3"
                                placeholder="0"
                                className="modal-form-code__input"
                                onInput={e => {
                                    const input = e.target as HTMLInputElement;
                                    input.value = input.value.replace(/[^0-9]/g, "");

                                    if (input.value.length == 1) {
                                        const nextInput = input.parentElement?.parentElement?.querySelectorAll(".modal-form-code__inputs input")[3] as HTMLInputElement;
                                        if (nextInput) nextInput.focus();
                                    }
                                }} />
                        </div>
                        <span className="modal-form-code__inputs-line"></span>
                        <div className="modal-form-code__inputs">
                            <input
                                type="text"
                                maxLength={1}
                                name="code-4"
                                placeholder="0"
                                className="modal-form-code__input"
                                onInput={e => {
                                    const input = e.target as HTMLInputElement;
                                    input.value = input.value.replace(/[^0-9]/g, "");

                                    if (input.value.length == 1) {
                                        const nextInput = input.nextElementSibling as HTMLInputElement;
                                        if (nextInput) nextInput.focus();
                                    }
                                }} />

                            <input
                                type="text"
                                maxLength={1}
                                name="code-5"
                                placeholder="0"
                                className="modal-form-code__input"
                                onInput={e => {
                                    const input = e.target as HTMLInputElement;
                                    input.value = input.value.replace(/[^0-9]/g, "");

                                    if (input.value.length == 1) {
                                        const nextInput = input.nextElementSibling as HTMLInputElement;
                                        if (nextInput) nextInput.focus();
                                    }
                                }} />

                            <input
                                type="text"
                                maxLength={1}
                                name="code-6"
                                placeholder="0"
                                className="modal-form-code__input"
                                onInput={e => {
                                    const input = e.target as HTMLInputElement;
                                    input.value = input.value.replace(/[^0-9]/g, "");
                                }} />
                        </div>
                    </div>
                    <div className="modal-form__btns">
                        <button
                            type="button"
                            onClick={() => setModalCode(false)}
                            className="modal-form__btn-submit btn-main">
                            {lang == "ru" ? "Подтвердить и подключить" : "Confirm and connect"}
                        </button>
                        <button
                            type="button"
                            className="modal-form__btn-later btn-black"
                            onClick={() => {
                                setModalCode(false);
                                setModal2FA(true);
                            }}>
                            {lang == "ru" ? "Вернуться назад" : "Back"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </>
}