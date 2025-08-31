// Notifications
// Imports

"use client";

import { useState, useEffect } from "react";

// Components

import { useContextState } from "@/components/Layout";

// Content

export default function Notifications() {
    // Variables

    const [tab, setTab] = useState(0);
    const { lang, setNewNotification } = useContextState();

    // Data

    const data = [
        {
            tab: 0,
            date: "06.05.2025 00:52",
            title: lang == "ru"
                ? "Уважаемые партнеры! С 05.05.2025 12:00 до 16:00 пройдет технические работы на сервере, вывод средств и изменение параметров будет недоступно!"
                : "Dear partners! From 05.05.2025 12:00 to 16:00, technical work will be carried out on the server, withdrawal of funds and changing parameters will be unavailable!",
            subtitle: lang == "ru"
                ? "Уважаемые партнеры! Заранее просим свое прощение за возможные неудобства, но нам необходимо провести технические работы, в которых будут исправлены некоторые некорректно работающие параметры в личном кабинете партнеров."
                : "Dear partners! We apologize in advance for any inconvenience, but we need to carry out technical work, in which some incorrectly working parameters in the partner's personal account will be corrected."
        },
        {
            tab: 1,
            date: "05.05.2025 00:52",
            title: lang == "ru"
                ? "Уважаемые партнеры! С 05.05.2025 12:00 до 16:00 пройдет технические работы на сервере, вывод средств и изменение параметров будет недоступно!"
                : "Dear partners! From 05.05.2025 12:00 to 16:00, technical work will be carried out on the server, withdrawal of funds and changing parameters will be unavailable!",
            subtitle: lang == "ru"
                ? "Уважаемые партнеры! Заранее просим свое прощение за возможные неудобства, но нам необходимо провести технические работы, в которых будут исправлены некоторые некорректно работающие параметры в личном кабинете партнеров."
                : "Dear partners! We apologize in advance for any inconvenience, but we need to carry out technical work, in which some incorrectly working parameters in the partner's personal account will be corrected."
        },
        {
            tab: 2,
            date: "04.05.2025 00:52",
            title: lang == "ru"
                ? "Уважаемые партнеры! С 05.05.2025 12:00 до 16:00 пройдет технические работы на сервере, вывод средств и изменение параметров будет недоступно!"
                : "Dear partners! From 05.05.2025 12:00 to 16:00, technical work will be carried out on the server, withdrawal of funds and changing parameters will be unavailable!",
            subtitle: lang == "ru"
                ? "Уважаемые партнеры! Заранее просим свое прощение за возможные неудобства, но нам необходимо провести технические работы, в которых будут исправлены некоторые некорректно работающие параметры в личном кабинете партнеров."
                : "Dear partners! We apologize in advance for any inconvenience, but we need to carry out technical work, in which some incorrectly working parameters in the partner's personal account will be corrected."
        },
        {
            tab: 3,
            date: "03.05.2025 00:52",
            title: lang == "ru"
                ? "Уважаемые партнеры! С 05.05.2025 12:00 до 16:00 пройдет технические работы на сервере, вывод средств и изменение параметров будет недоступно!"
                : "Dear partners! From 05.05.2025 12:00 to 16:00, technical work will be carried out on the server, withdrawal of funds and changing parameters will be unavailable!",
            subtitle: lang == "ru"
                ? "Уважаемые партнеры! Заранее просим свое прощение за возможные неудобства, но нам необходимо провести технические работы, в которых будут исправлены некоторые некорректно работающие параметры в личном кабинете партнеров."
                : "Dear partners! We apologize in advance for any inconvenience, but we need to carry out technical work, in which some incorrectly working parameters in the partner's personal account will be corrected."
        }
    ];

    // Notifications

    useEffect(() => {
        // Пример, как "прочитать" уведомления

        setTimeout(() => setNewNotification(false), 5000);
    }, [setNewNotification]);

    // Render

    return <main className="main main-padd">
        <section className="page__notification">
            <div className="notification__container container">
                <div className="notification__inner">
                    <h1 className="notification__title title-h1">{lang == "ru" ? "Уведомления" : "Notifications"}</h1>
                    <div className="notification__tabs">
                        <div
                            onClick={() => setTab(0)}
                            className={tab == 0 ? "notification__tab notification__tab--active" : "notification__tab"}>
                            {lang == "ru" ? "Все уведомления" : "All notifications"}
                        </div>

                        <div
                            onClick={() => setTab(1)}
                            className={tab == 1 ? "notification__tab notification__tab--active" : "notification__tab"}>
                            {lang == "ru" ? "Важные" : "Important"}
                        </div>

                        <div
                            onClick={() => setTab(2)}
                            className={tab == 2 ? "notification__tab notification__tab--active" : "notification__tab"}>
                            {lang == "ru" ? "Новости" : "News"}
                        </div>
                        <div
                            onClick={() => setTab(3)}
                            className={tab == 3 ? "notification__tab notification__tab--active" : "notification__tab"}>
                            {lang == "ru" ? "Обновления" : "Updates"}
                        </div>
                    </div>

                    <div className="notification__column notification__column--active">
                        {data.filter((item) => tab == 0 || item.tab == tab).map((item, index) => <div className="notification__card" key={index}>
                            <div className="notification__card-img">
                                <svg width="56" height="56" viewBox="0 0 56 56" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <rect width="56" height="56" rx="12" fill="#0A0A0A" />
                                    <g clipPath="url(#clip0_1_413)">
                                        <path
                                            d="M31.7356 13.0075C32.14 12.977 32.5463 13.0317 32.9275 13.1678C33.3087 13.304 33.6559 13.5185 33.9459 13.797C34.2359 14.0756 34.4621 14.4117 34.6093 14.783C34.7566 15.1542 34.8214 15.5521 34.7996 15.95V15.9425C34.7518 16.9557 34.3086 17.9119 33.562 18.6126C32.8153 19.3132 31.8227 19.7044 30.7901 19.705L30.7074 19.7037H30.7112C30.3014 19.7476 29.8867 19.6999 29.4983 19.5642C29.1098 19.4284 28.7576 19.2082 28.4679 18.92C28.1783 18.6317 27.9587 18.2829 27.8257 17.8995C27.6926 17.5162 27.6494 17.1083 27.6994 16.7062L27.6981 16.7187C27.7366 15.7009 28.1832 14.7393 28.9405 14.0436C29.6977 13.3479 30.7043 12.9746 31.7406 13.005H31.7343L31.7356 13.0075ZM25.4408 43C23.8274 43 22.6427 42.0212 23.7726 37.7175L25.6253 30.0825C25.9485 28.86 26.0007 28.3712 25.6253 28.3712C24.2472 28.7125 22.9404 29.2873 21.7635 30.07L21.8055 30.0437L21 28.7225C24.9267 25.445 29.4464 23.5237 31.3805 23.5237C32.994 23.5237 33.2638 25.4312 32.4558 28.3662L30.3359 36.3925C29.9592 37.8112 30.1221 38.3 30.4962 38.3C31.8455 37.9997 33.0975 37.3743 34.1392 36.48L34.129 36.4887L35.0452 37.7125C31.2228 41.5275 27.053 43.0025 25.4395 43.0025L25.4408 43Z"
                                            fill="white" fillOpacity="0.7" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_1_413">
                                            <rect width="14" height="30" fill="white"
                                                transform="translate(21 13)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </div>
                            <div className="notification__card-content">
                                <span className="notification__card-date">{item.date}</span>
                                <h3 className="notification__card-title">{item.title}</h3>
                                <p className="notification__card-subtitle">{item.subtitle}</p>
                            </div>
                        </div>)}
                    </div>
                </div>
            </div>
        </section>
    </main>
}