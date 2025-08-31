// Create Shop Domain
// Imports

"use client";

import Link from "next/link";
import { useState } from "react";

// Components

import { useContextState } from "@/components/Layout";

// Content

export default function CreateShopDomain() {
    const [tab, setTab] = useState(0);
    const { lang } = useContextState();

    return <main className="main main-padd">
        <section className="page__create-store">
            <div className="create-store__container container">
                <div className="create-store__inner">
                    <Link href="/dasboard/shops/create" className="create-store__back">
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M6.88344 4L8.0987 5.37877L5.28233 8.54371L17 8.55635L16.9983 10.501L5.31247 10.4884L8.08148 13.629L6.86105 15L2 9.48687L6.88344 4Z"
                                fill="white" fillOpacity="0.5" />
                        </svg>
                        <span className="create-store__back-text">{lang == "ru" ? "Вернутся назад" : "Return to the previous page"}</span>
                    </Link>
                    <div className="create-store__content">
                        <div className="create-store-domain">
                            <div className="create-store-domain__head">
                                <h1 className="create-store__title title-h1">{lang == "ru" ? "Подтвердите владение доменом" : "Verify domain ownership"}</h1>
                                <p className="create-store__subtitle">{lang == "ru" ? "Выберите наиболее удобный для Вас вариант подтверждения" : "Choose the most convenient option for you to verify"}</p>
                            </div>
                            <div className="create-store-domain__tabs">
                                <div className={`create-store-domain__tab ${tab == 0 ? "create-store-domain__tab--active" : ""}`} onClick={() => setTab(0)}>{lang == "ru" ? "DNS-запись" : "DNS record"}</div>
                                <div className={`create-store-domain__tab ${tab == 1 ? "create-store-domain__tab--active" : ""}`} onClick={() => setTab(1)}>{lang == "ru" ? "HTML-файл" : "HTML file"}</div>
                                <div className={`create-store-domain__tab ${tab == 2 ? "create-store-domain__tab--active" : ""}`} onClick={() => setTab(2)}>{lang == "ru" ? "Мета-тег" : "Meta tag"}</div>
                            </div>
                            <div className="create-store-domain__item create-store-domain__item--active">
                                <div className="create-store__warning">
                                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M9.50065 1.58337C5.13065 1.58337 1.58398 5.13004 1.58398 9.50004C1.58398 13.87 5.13065 17.4167 9.50065 17.4167C13.8707 17.4167 17.4173 13.87 17.4173 9.50004C17.4173 5.13004 13.8707 1.58337 9.50065 1.58337ZM10.2923 13.4584H8.70898V8.70837H10.2923V13.4584ZM10.2923 7.12504H8.70898V5.54171H10.2923V7.12504Z"
                                            fill="#0079EC" />
                                    </svg>
                                    <p className="create-store__warning-text">
                                        {tab == 0
                                            ? lang == "ru"
                                                ? "Добавьте в DNS домена TXT-запись, указанную ниже. Важно, чтобы ранее указанный Вами домен был верный, иначе проверка не будет пройдена."
                                                : "Add a TXT record to the DNS domain, specified below. It is important that the previously specified domain is correct, otherwise the verification will not be passed."
                                            : tab == 1
                                                ? lang == "ru"
                                                    ? "Скачайте файл по кнопке ниже, загрузите его в корневую папку сайта на сервере вашего-хостинг провайдера и нажмите кнопку “Продолжить”"
                                                    : "Download the file by the button below, upload it to the root folder of the site on the server of your hosting provider and click the “Continue” button"
                                                : lang == "ru"
                                                    ? "Добавьте код, указанный ниже, перед закрывающимся тегом <head>, после завершения процедуры, нажмите кнопку “Продолжить”"
                                                    : "Add the code specified below, before the closing tag <head>, after the completion of the procedure, click the “Continue” button"}
                                    </p>
                                </div>
                                <div className="create-store-domain__content">
                                    {tab == 0 ? <>
                                        <span className="create-store-domain__value value-copy">paypaw-verification:
                                            4G89dMgvXZ561</span>
                                        <button
                                            type="button"
                                            className="create-store-domain__btn-copy btn-copy"
                                            onClick={() => navigator.clipboard.writeText(document.querySelector(".create-store-domain__value")?.textContent || "")}>
                                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M16.666 4.16671V16.6667C16.666 17.2192 16.4465 17.7491 16.0558 18.1398C15.6651 18.5305 15.1352 18.75 14.5827 18.75H6.24935C5.69682 18.75 5.16691 18.5305 4.77621 18.1398C4.38551 17.7491 4.16602 17.2192 4.16602 16.6667V7.54379C4.16605 7.26625 4.22154 6.99151 4.32923 6.73571C4.43691 6.47991 4.59462 6.24821 4.7931 6.05421L8.24622 2.67712C8.63543 2.29656 9.15813 2.08344 9.70247 2.08337H14.5827C15.1352 2.08337 15.6651 2.30287 16.0558 2.69357C16.4465 3.08427 16.666 3.61417 16.666 4.16671Z"
                                                    stroke="#0079EC" strokeWidth="1.75" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                                <path
                                                    d="M8.33301 18.7501V20.8334C8.33301 21.3859 8.5525 21.9159 8.9432 22.3066C9.3339 22.6973 9.86381 22.9167 10.4163 22.9167H18.7497C19.3022 22.9167 19.8321 22.6973 20.2228 22.3066C20.6135 21.9159 20.833 21.3859 20.833 20.8334V9.37508C20.833 8.82255 20.6135 8.29264 20.2228 7.90194C19.8321 7.51124 19.3022 7.29175 18.7497 7.29175H16.6663"
                                                    stroke="#0079EC" strokeWidth="1.75" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </> : tab == 1 ? <>
                                        <span className="create-store-domain__value">paypawp-verification-595984.html</span>
                                        <button className="create-store-domain__btn-copy btn-download" type="button">
                                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M12.4997 16.6667L17.708 11.4584L16.2497 9.948L13.5413 12.6563V4.16675H11.458V12.6563L8.74967 9.948L7.29134 11.4584L12.4997 16.6667ZM18.7497 20.8334C19.3226 20.8334 19.8129 20.6296 20.2205 20.222C20.6281 19.8143 20.8323 19.3237 20.833 18.7501V15.6251H18.7497V18.7501H6.24967V15.6251H4.16634V18.7501C4.16634 19.323 4.37016 19.8136 4.7778 20.222C5.18544 20.6303 5.67606 20.8341 6.24967 20.8334H18.7497Z"
                                                    fill="#0079EC" />
                                            </svg>
                                        </button>
                                    </> : <>
                                        <span className="create-store-domain__value value-copy">&lt;meta name=”pawverify”
                                            content=”1234567890” /&gt;</span>
                                        <button
                                            type="button"
                                            className="create-store-domain__btn-copy btn-copy"
                                            onClick={() => navigator.clipboard.writeText(document.querySelector(".create-store-domain__value")?.textContent || "")}>
                                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M16.666 4.16671V16.6667C16.666 17.2192 16.4465 17.7491 16.0558 18.1398C15.6651 18.5305 15.1352 18.75 14.5827 18.75H6.24935C5.69682 18.75 5.16691 18.5305 4.77621 18.1398C4.38551 17.7491 4.16602 17.2192 4.16602 16.6667V7.54379C4.16605 7.26625 4.22154 6.99151 4.32923 6.73571C4.43691 6.47991 4.59462 6.24821 4.7931 6.05421L8.24622 2.67712C8.63543 2.29656 9.15813 2.08344 9.70247 2.08337H14.5827C15.1352 2.08337 15.6651 2.30287 16.0558 2.69357C16.4465 3.08427 16.666 3.61417 16.666 4.16671Z"
                                                    stroke="#0079EC" strokeWidth="1.75" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                                <path
                                                    d="M8.33301 18.7501V20.8334C8.33301 21.3859 8.5525 21.9159 8.9432 22.3066C9.3339 22.6973 9.86381 22.9167 10.4163 22.9167H18.7497C19.3022 22.9167 19.8321 22.6973 20.2228 22.3066C20.6135 21.9159 20.833 21.3859 20.833 20.8334V9.37508C20.833 8.82255 20.6135 8.29264 20.2228 7.90194C19.8321 7.51124 19.3022 7.29175 18.7497 7.29175H16.6663"
                                                    stroke="#0079EC" strokeWidth="1.75" strokeLinecap="round"
                                                    strokeLinejoin="round" />
                                            </svg>
                                        </button>
                                    </>}
                                </div>
                                <Link href="/dashboard/shops" className="create-store-domain__btn btn-main">
                                    {lang == "ru" ? "Продолжить" : "Continue"}
                                    <svg width="21" height="21" viewBox="0 0 21 21" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M13.3916 4.42108L12.0484 5.94499L15.1612 9.44308L2.21011 9.45705L2.21202 11.6064L15.1279 11.5924L12.0674 15.0637L13.4163 16.579L18.7891 10.4855L13.3916 4.42108Z"
                                            fill="white" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
}