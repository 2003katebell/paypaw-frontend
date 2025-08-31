// Create Shop
// Imports

"use client";

import Link from "next/link";
import { useState } from "react";

// Components

import { useContextState } from "@/components/Layout";

// Content

export default function CreateShop() {
    const { lang } = useContextState();
    const [checked, setChecked] = useState(false);

    return <main className="main main-padd">
        <section className="page__create-store">
            <div className="create-store__container container">
                <div className="create-store__inner">
                    <Link href="/dashboard/shops" className="create-store__back">
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M6.88344 4L8.0987 5.37877L5.28233 8.54371L17 8.55635L16.9983 10.501L5.31247 10.4884L8.08148 13.629L6.86105 15L2 9.48687L6.88344 4Z"
                                fill="white" fillOpacity="0.5" />
                        </svg>
                        <span className="create-store__back-text">{lang == "ru" ? "Вернутся на главную" : "Return to the main page"}</span>
                    </Link>
                    <div className="create-store__content">
                        <div className="create-store-request">
                            <div className="create-store-request__head">
                                <h1 className="create-store__title title-h1">{lang == "ru" ? "Создание нового магазина" : "Create a new store"}</h1>
                                <p className="create-store__subtitle">{lang == "ru" ? "Информация и статус о всех ваших мерчантах доступна на этой странице" : "Information and status about all your merchants is available on this page"}</p>
                            </div>
                            <div className="create-store__warning">
                                <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M9.50065 1.58337C5.13065 1.58337 1.58398 5.13004 1.58398 9.50004C1.58398 13.87 5.13065 17.4167 9.50065 17.4167C13.8707 17.4167 17.4173 13.87 17.4173 9.50004C17.4173 5.13004 13.8707 1.58337 9.50065 1.58337ZM10.2923 13.4584H8.70898V8.70837H10.2923V13.4584ZM10.2923 7.12504H8.70898V5.54171H10.2923V7.12504Z"
                                        fill="#0079EC" />
                                </svg>
                                <p className="create-store__warning-text">
                                    {lang == "ru" ? "Перед подачей заявки на создание нового магазина, убедитесь, что Ваш вебсайт соотвествует всем правилам сервиса" : "Before submitting an application to create a new store, make sure your website complies with all the rules of the service"}
                                </p>
                            </div>
                            <form action="/dashboard/shops/create/domain" className="create-store-request__form">
                                <label className="create-store-request__label">
                                    <span className="create-store-request__label-name">{lang == "ru" ? "Название магазина" : "Store name"}</span>
                                    <input
                                        required
                                        type="text"
                                        name="name"
                                        minLength={4}
                                        className="create-store-request__input"
                                        placeholder={lang == "ru" ? "Магазин по продаже жвачек" : "Store for selling chewing gum"} />
                                </label>
                                <label className="create-store-request__label">
                                    <span className="create-store-request__label-name">{lang == "ru" ? "Ссылка на веб-сайт" : "Website link"}</span>
                                    <input
                                        required
                                        type="text"
                                        name="domain"
                                        minLength={4}
                                        placeholder="https://hooba-booba.store/"
                                        className="create-store-request__input" />
                                </label>
                                <label className="create-store-request__label-check">
                                    <input
                                        required
                                        type="checkbox"
                                        checked={checked}
                                        className="create-store-request__label-checkbox"
                                        onChange={() => setChecked(!checked)} />
                                    <span className="create-store-request__label-check-text">
                                        {lang == "ru" ? "Я ознакомился и соглашаюсь со всеми " : "I have read and agree to all "}
                                        <Link href="" className="label-check-text-link">{lang == "ru" ? "правилами сервиса" : "rules of the service"}</Link>,
                                        <Link href="" className="label-check-text-link">{lang == "ru" ? "обработкой персональных данных" : "processing of personal data"}</Link>
                                        {lang == "ru" ? " и " : " and "}
                                        <Link href="" className="label-check-text-link">{lang == "ru" ? "политикой AML-проверок" : "AML-verification policy"}</Link>
                                    </span>
                                </label>
                                <button className="create-store-request__btn btn-main" type="submit">
                                    {lang == "ru" ? "Отправить заявку" : "Submit application"}
                                    <svg width="21" height="21" viewBox="0 0 21 21" fill="none"
                                        xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            d="M13.3916 4.42102L12.0484 5.94492L15.1612 9.44302L2.21011 9.45699L2.21202 11.6064L15.1279 11.5924L12.0674 15.0636L13.4163 16.5789L18.7891 10.4855L13.3916 4.42102Z"
                                            fill="white" />
                                    </svg>
                                </button>
                                <p className="create-store-request__bottom-text">
                                    {lang == "ru" ? "Ориентировочное время рассмотрения заявки составляет" : "The approximate time for considering the application is"}
                                    <span className="create-store-request__bottom-text-sp">{lang == "ru" ? "~17 часов" : "~17 hours"}</span>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
}