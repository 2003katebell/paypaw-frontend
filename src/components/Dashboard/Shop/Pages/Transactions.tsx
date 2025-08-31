// Transactions
// Imports

"use client";

import { useDebounce } from "use-debounce";
import { useState, useEffect } from "react";

// Components

import { useContextState } from "@/components/Layout";

// Content

// eslint-disable-next-line @typescript-eslint/no-explicit-any 
export default function Transactions({ shop }: { shop: any }) {
    // Variables

    const { lang } = useContextState();

    const [sort, setSort] = useState(0);
    const [search, setSearch] = useState("");
    const [dropdown, setDropdown] = useState(false);
    const [transactions, setTransactions] = useState(shop.transactions);

    const [debouncedSearch] = useDebounce(search, 500);

    // Languages

    const dropdownLang = {
        ru: ["дате", "сумме"],
        en: ["date", "amount"]
    }

    // Dropdown

    useEffect(() => {
        const setSelect = (e: Event) => {
            if (e.target instanceof Element && !e.target.closest(".dropdown")) setDropdown(false);
        }

        document.addEventListener("click", setSelect);
        return () => document.removeEventListener("click", setSelect);
    }, [setDropdown]);

    // Search & Sort

    useEffect(() => {
        let newTransactions = shop.transactions;

        // Search

        // eslint-disable-next-line @typescript-eslint/no-explicit-any 
        if (debouncedSearch.length > 0) newTransactions = newTransactions.slice().filter((item: any) => item.transaction.includes(debouncedSearch) || item.id.toString().includes(debouncedSearch));

        // Sort

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (sort == 0) newTransactions = newTransactions.slice().sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        else newTransactions = newTransactions.slice().sort((a: any, b: any) => b.amount - a.amount);

        setTransactions(newTransactions);
    }, [debouncedSearch, sort, shop.transactions]);

    // Accordion

    const accordion = (e: React.MouseEvent<HTMLDivElement>) => {
        const accContent = e.currentTarget.parentElement?.querySelector(".store-management-transactions__accordion-content");
        const accHead = e.currentTarget.parentElement;
        const activeClassContent = "accordion__item-content--show";
        const activeClassHead = "accordion__item-head--show";
        const activeClassWrapper = "accordion__item-wrapper--show";

        if (accContent && accHead) {
            accContent.classList.toggle(activeClassContent);
            accHead.classList.toggle(activeClassHead);
            accHead.classList.toggle(activeClassWrapper);

            if (accContent.classList.contains(activeClassContent)) (accContent as HTMLElement).style.maxHeight = (accContent as HTMLElement).scrollHeight + "px";
            else (accContent as HTMLElement).style.maxHeight = "";
        }
    }

    // Render

    return <div className="store-managment__content">
        <div className="store-management-transactions">
            <div className="store-management-transactions__head">
                <div className="store-management-transactions__text">
                    <h2 className="store-management-transactions store-management-title">{lang == "ru" ? "Транзакции" : "Transactions"}</h2>
                    <p className="store-management-transactions store-management-subtitle">
                        {lang == "ru" ? "Включайте необходимые и желаемые Вами способы оплаты, отключайте те, которые не хотите принимать в своем магазине. Подключение и отключение токенов занимает одно мгновение." : "Include the necessary and desired payment methods, disable those you do not want to accept in your store. Connecting and disconnecting tokens takes one moment."}
                    </p>
                </div>
                <form action="#" className="store-management-transactions__form">
                    <label className="store-management-transactions__search">
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_1_1150)">
                                <path
                                    d="M14.994 13.6715L19 17.6765L17.6765 19L13.6715 14.994C12.1813 16.1887 10.3278 16.8384 8.41784 16.8357C3.77119 16.8357 0 13.0645 0 8.41784C0 3.77119 3.77119 0 8.41784 0C13.0645 0 16.8357 3.77119 16.8357 8.41784C16.8384 10.3278 16.1887 12.1813 14.994 13.6715ZM13.1178 12.9775C14.3046 11.7566 14.9674 10.1205 14.965 8.41784C14.965 4.80097 12.0347 1.87063 8.41784 1.87063C4.80097 1.87063 1.87063 4.80097 1.87063 8.41784C1.87063 12.0347 4.80097 14.965 8.41784 14.965C10.1205 14.9674 11.7566 14.3046 12.9775 13.1178L13.1178 12.9775Z"
                                    fill="#0079EC" />
                            </g>
                            <defs>
                                <clipPath id="clip0_1_1150">
                                    <rect width="19" height="19" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                        <input
                            type="search"
                            name="search"
                            value={search}
                            onChange={e => setSearch(e.currentTarget.value)}
                            className="store-management-transactions__search-input"
                            placeholder={lang == "ru" ? "Введите номер платежа или адрес..." : "Enter the payment number or address..."} />
                    </label>
                    <div className="store-management-transactions__dropdown dropdown">
                        <div className="store-management-transactions__dropdown-head dropdown-head" onClick={() => setDropdown(!dropdown)}>
                            <div
                                className="store-management-transactions__dropdown-head-cotent dropdown-head-cotent">
                                <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M2.375 14.25H7.125V12.6667H2.375V14.25ZM2.375 4.75V6.33333H16.625V4.75H2.375ZM2.375 10.2917H11.875V8.70833H2.375V10.2917Z"
                                        fill="#0079EC" />
                                </svg>
                                <span className="store-management-transactions__dropdown-head-value">
                                    {lang == "ru" ? "Сортировка по" : "Sort by"} <span
                                        className="store-management-transactions__dropdown-head-value-sp dropdown-head-value">{dropdownLang[lang as keyof typeof dropdownLang][sort]}</span>
                                </span>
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
                        <div
                            className={dropdown ? "store-management-transactions__dropdown-content dropdown-content dropdown-content--active" : "store-management-transactions__dropdown-content dropdown-content"}>
                            <ul className="store-management-transactions__dropdown-list dropdown-list">
                                <li
                                    className="store-management-transactions__dropdown-item dropdown-item"
                                    onClick={() => { setSort(0); setDropdown(false); }}>
                                    {dropdownLang[lang as keyof typeof dropdownLang][0]}
                                </li>
                                <li
                                    className="store-management-transactions__dropdown-item dropdown-item"
                                    onClick={() => { setSort(1); setDropdown(false); }}>
                                    {dropdownLang[lang as keyof typeof dropdownLang][1]}
                                </li>
                            </ul>
                        </div>
                    </div>
                </form>
            </div>
            <div className="store-management-transactions__accordions">
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                {transactions.map((transaction: any, index: number) => <div className="store-management-transactions__accordion" key={index}>
                    <div
                        className="store-management-transactions__accordion-head"
                        onClick={e => accordion(e)}>
                        <div className="store-management-transactions__accordion-head-left">
                            <div className="store-management-transactions__accordion-content-head">
                                {transaction.status == 0
                                    ? <svg width="45" height="45" viewBox="0 0 45 45" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_1_1168)">
                                            <rect width="45" height="45" rx="10" fill="#0079EC"
                                                fillOpacity="0.1" />
                                            <path
                                                d="M16.0265 31.113L14.1409 29.2274L25.4546 17.9136L15.0837 17.9136L15.0837 15.2361L30.0178 15.2361L30.0178 30.1702L27.3403 30.1702L27.3402 19.7993L16.0265 31.113Z"
                                                fill="#0079EC" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_1_1168">
                                                <rect width="45" height="45" rx="10" fill="white" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                    : transaction.status == 1
                                        ? <svg width="45" height="45" viewBox="0 0 45 45" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <rect width="45" height="45" rx="10" fill="#F7931A"
                                                fillOpacity="0.1" />
                                            <path
                                                d="M29.2943 20.6274C28.7387 20.6274 28.2663 20.8216 27.8769 21.21C27.4876 21.5985 27.2934 22.0709 27.2943 22.6274C27.2952 23.1838 27.4894 23.6558 27.8769 24.0434C28.2645 24.4309 28.7369 24.6256 29.2943 24.6274C29.8516 24.6291 30.3236 24.4345 30.7103 24.0434C31.0969 23.6522 31.2916 23.1802 31.2943 22.6274C31.2969 22.0745 31.1023 21.602 30.7103 21.21C30.3183 20.818 29.8463 20.6238 29.2943 20.6274ZM22.6276 20.6274C22.072 20.6274 21.5996 20.8216 21.2103 21.21C20.8209 21.5985 20.6267 22.0709 20.6276 22.6274C20.6285 23.1838 20.8227 23.6558 21.2103 24.0434C21.5978 24.4309 22.0703 24.6256 22.6276 24.6274C23.1849 24.6291 23.6569 24.4345 24.0436 24.0434C24.4303 23.6523 24.6249 23.1802 24.6276 22.6274C24.6303 22.0745 24.4356 21.602 24.0436 21.21C23.6516 20.818 23.1796 20.6238 22.6276 20.6274ZM15.9609 20.6274C15.4054 20.6274 14.9329 20.8216 14.5436 21.21C14.1543 21.5985 13.96 22.0709 13.9609 22.6274C13.9618 23.1838 14.156 23.6558 14.5436 24.0434C14.9312 24.4309 15.4036 24.6256 15.9609 24.6274C16.5183 24.6291 16.9903 24.4345 17.3769 24.0434C17.7636 23.6523 17.9583 23.1802 17.9609 22.6274C17.9636 22.0745 17.7689 21.602 17.3769 21.21C16.9849 20.818 16.5129 20.6238 15.9609 20.6274ZM22.6276 9.29403C24.472 9.29403 26.2054 9.64425 27.8276 10.3447C29.4498 11.0451 30.8609 11.9949 32.0609 13.194C33.2609 14.3931 34.2107 15.8042 34.9103 17.4274C35.6098 19.0505 35.96 20.7838 35.9609 22.6274C35.9618 24.4709 35.6116 26.2042 34.9103 27.8274C34.2089 29.4505 33.2592 30.8616 32.0609 32.0607C30.8627 33.2598 29.4516 34.2096 27.8276 34.91C26.2036 35.6105 24.4703 35.9607 22.6276 35.9607C20.7849 35.9607 19.0516 35.6105 17.4276 34.91C15.8036 34.2096 14.3925 33.2598 13.1943 32.0607C11.996 30.8616 11.0458 29.4505 10.3436 27.8274C9.64138 26.2043 9.2916 24.4709 9.29427 22.6274C9.29693 20.7838 9.64715 19.0505 10.3449 17.4274C11.0427 15.8043 11.9925 14.3931 13.1943 13.194C14.396 11.9949 15.8072 11.0447 17.4276 10.3434C19.048 9.64203 20.7814 9.29225 22.6276 9.29403ZM22.6276 11.9607C19.6498 11.9607 17.1276 12.994 15.0609 15.0607C12.9943 17.1274 11.9609 19.6496 11.9609 22.6274C11.9609 25.6051 12.9943 28.1274 15.0609 30.194C17.1276 32.2607 19.6498 33.294 22.6276 33.294C25.6054 33.294 28.1276 32.2607 30.1943 30.194C32.2609 28.1274 33.2943 25.6051 33.2943 22.6274C33.2943 19.6496 32.2609 17.1274 30.1943 15.0607C28.1276 12.994 25.6054 11.9607 22.6276 11.9607Z"
                                                fill="#F7931A" />
                                        </svg>
                                        : <svg width="45" height="45" viewBox="0 0 45 45" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <rect width="45" height="45" rx="10" fill="#EF5252"
                                                fillOpacity="0.1" />
                                            <path
                                                d="M22.6276 15.9607C22.2498 15.9607 21.9329 16.0887 21.6769 16.3447C21.4209 16.6007 21.2934 16.9171 21.2943 17.294C21.2952 17.6709 21.4232 17.9874 21.6783 18.2434C21.9334 18.4994 22.2498 18.6274 22.6276 18.6274C23.0054 18.6274 23.3218 18.4994 23.5769 18.2434C23.832 17.9874 23.96 17.6709 23.9609 17.294C23.9618 16.9171 23.8338 16.6002 23.5769 16.3434C23.32 16.0865 23.0036 15.9589 22.6276 15.9607ZM23.9609 21.294L21.2943 21.294L21.2943 29.294L23.9609 29.294L23.9609 21.294ZM22.6276 9.29403C24.472 9.29403 26.2054 9.64425 27.8276 10.3447C29.4498 11.0451 30.8609 11.9949 32.0609 13.194C33.2609 14.3931 34.2107 15.8042 34.9103 17.4274C35.6098 19.0505 35.96 20.7838 35.9609 22.6274C35.9618 24.4709 35.6116 26.2042 34.9103 27.8274C34.2089 29.4505 33.2592 30.8616 32.0609 32.0607C30.8627 33.2598 29.4516 34.2096 27.8276 34.91C26.2036 35.6105 24.4703 35.9607 22.6276 35.9607C20.7849 35.9607 19.0516 35.6105 17.4276 34.91C15.8036 34.2096 14.3925 33.2598 13.1943 32.0607C11.996 30.8616 11.0458 29.4505 10.3436 27.8274C9.64138 26.2043 9.2916 24.4709 9.29427 22.6274C9.29693 20.7838 9.64715 19.0505 10.3449 17.4274C11.0427 15.8043 11.9925 14.3931 13.1943 13.194C14.396 11.9949 15.8072 11.0447 17.4276 10.3434C19.048 9.64203 20.7814 9.29225 22.6276 9.29403ZM22.6276 11.9607C19.6498 11.9607 17.1276 12.994 15.0609 15.0607C12.9943 17.1274 11.9609 19.6496 11.9609 22.6274C11.9609 25.6051 12.9943 28.1274 15.0609 30.194C17.1276 32.2607 19.6498 33.294 22.6276 33.294C25.6054 33.294 28.1276 32.2607 30.1943 30.194C32.2609 28.1274 33.2943 25.6051 33.2943 22.6274C33.2943 19.6496 32.2609 17.1274 30.1943 15.0607C28.1276 12.994 25.6054 11.9607 22.6276 11.9607Z"
                                                fill="#EF5252" />
                                        </svg>}
                                <div className="store-management-transactions__accordion-content-text">
                                    <span
                                        className="store-management-transactions__accordion-content-name">{transaction.transaction}</span>
                                    <span
                                        className={`store-management-transactions__accordion-content-status ${transaction.status == 0 ? "" : transaction.status == 1 ? "accordion-content-waiting" : "accordion-content-error"}`}>
                                        {transaction.status == 0
                                            ? lang == "ru" ? "Успешная транзакция" : "Successful transaction" :
                                            transaction.status == 1 ? lang == "ru" ? "Ожидаем подтверждения..." : "Waiting for confirmation..."
                                                : lang == "ru" ? "Провал! AML-проверка не пройдена" : "Error! AML check failed"}
                                    </span>
                                </div>
                            </div>
                            <ul className="store-management-transactions__accordion-head-list">
                                <li className="store-management-transactions__accordion-head-item">
                                    <span className="store-management-transactions__accordion-head-item-mob">
                                        {lang == "ru" ? "Сумма платежа" : "Payment amount"}
                                    </span>
                                    ${transaction.amount}</li>
                                <li className="store-management-transactions__accordion-head-item">
                                    <span className="store-management-transactions__accordion-head-item-mob">
                                        {lang == "ru" ? "Номер ордера" : "Order number"}
                                    </span>
                                    {transaction.id}</li>
                                <li className="store-management-transactions__accordion-head-item">
                                    <span className="store-management-transactions__accordion-head-item-mob">
                                        {lang == "ru" ? "Дата" : "Date"}
                                    </span>
                                    {transaction.date}</li>
                            </ul>
                        </div>
                        <div className="store-management-transactions__accordion-head-right">
                            <span className="store-management-transactions__accordion-btc">{transaction.crypto.prefix}{transaction.crypto.value} {transaction.crypto.key}</span>
                            <span className="store-management-transactions__accordion-usdt">~{transaction.crypto.estimated} USDT</span>
                        </div>
                    </div>
                    <div className="store-management-transactions__accordion-content">
                        <div className="store-management-transactions__accordion-body">
                            <h5 className="store-management-transactions__accordion-title">{lang == "ru" ? "Детали транзакции" : "Transaction details"}</h5>
                            <div className="store-management-transactions__accordion-rows">
                                <div className="store-management-transactions__accordion-row">
                                    <span
                                        className="store-management-transactions__accordion-row-name">{lang == "ru" ? "Хэш транзакции" : "Transaction hash"}</span>
                                    <span
                                        className="store-management-transactions__accordion-row-value">{transaction.details.hash}</span>
                                </div>
                                <div className="store-management-transactions__accordion-row">
                                    <span
                                        className="store-management-transactions__accordion-row-name">{lang == "ru" ? "Подтверждения" : "Confirmations"}</span>
                                    <span
                                        className="store-management-transactions__accordion-row-value">{transaction.details.confirmations}</span>
                                </div>
                                <div className="store-management-transactions__accordion-row">
                                    <span
                                        className="store-management-transactions__accordion-row-name">{lang == "ru" ? "Результат" : "Result"}</span>
                                    <span
                                        className={`store-management-transactions__accordion-row-status accordion-row-success ${transaction.status == 0 ? "" : transaction.status == 1 ? "accordion-row-waiting" : "accordion-row-error"}`}>
                                        {transaction.status == 0
                                            ? lang == "ru" ? "Успешно" : "Success" :
                                            transaction.status == 1 ? lang == "ru" ? "Ожидание" : "Waiting"
                                                : lang == "ru" ? "Ошибка" : "Error"}
                                    </span>
                                </div>
                                <div className="store-management-transactions__accordion-row">
                                    <span
                                        className="store-management-transactions__accordion-row-name">{lang == "ru" ? "Блоки" : "Blocks"}</span>
                                    <span
                                        className="store-management-transactions__accordion-row-value">{transaction.details.blocks}</span>
                                </div>
                                <div className="store-management-transactions__accordion-row">
                                    <span
                                        className="store-management-transactions__accordion-row-name">{lang == "ru" ? "Время" : "Time"}</span>
                                    <span
                                        className="store-management-transactions__accordion-row-value">{transaction.date}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>)}
            </div>
        </div>
    </div>
}