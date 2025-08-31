// Settings
// Imports

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

// Coomponents

import { useContextState } from "@/components/Layout";

// Content

// eslint-disable-next-line @typescript-eslint/no-explicit-any 
export default function Settings({ shop }: { shop: any }) {
    // Variables

    const { lang } = useContextState();

    const [changeName, setChangeName] = useState(shop.name);
    const [changeNameStatus, setChangeNameStatus] = useState(false);

    // Slider

    useEffect(() => {
        const slider = document.getElementById("slider");
        const progress = document.getElementById("progress");
        const tooltip = document.getElementById("tooltip");
        const points = document.querySelectorAll(".slider-point");

        if (slider) {
            const pointValues = Array.from(points).map(point => {
                return parseInt(point.getAttribute("data-value") || "0") ||
                    parseInt((point as HTMLElement).style.left || "0") ||
                    (point.classList.contains("start-point") ? 0 : 100);
            });

            const sortedPointValues = [...new Set(pointValues)].sort((a, b) => a - b);
            const findNearestPoint = (value: number) => sortedPointValues.reduce((prev, curr) => Math.abs(curr - value) < Math.abs(prev - value) ? curr : prev);

            slider.addEventListener("input", () => {
                const snappedValue = findNearestPoint(parseInt((slider as HTMLInputElement).value));
                (slider as HTMLInputElement).value = snappedValue.toString();

                const percent = snappedValue + "%";

                (progress as HTMLElement).style.width = percent;

                (tooltip as HTMLElement).textContent = snappedValue / 10 + "%";
                (tooltip as HTMLElement).style.left = percent;

                updateActivePoints(snappedValue);
            });

            points.forEach(point => point.addEventListener("click", () => {
                const pointValue = parseInt(point.getAttribute("data-value") || "0") ||
                    parseInt((point as HTMLElement).style.left || "0") ||
                    (point.classList.contains("start-point") ? 0 : 100);

                (slider as HTMLInputElement).value = pointValue.toString();

                const event = new Event("input");
                slider.dispatchEvent(event);
            }));

            const updateActivePoints = (value: number) => {
                points.forEach(point => {
                    const pointValue = parseInt(point.getAttribute("data-value") || "0") ||
                        parseInt((point as HTMLElement).style.left || "0") ||
                        (point.classList.contains("start-point") ? 0 : 100);

                    if (pointValue <= value) point.classList.add("active");
                    else point.classList.remove("active");
                });
            }

            slider.dispatchEvent(new Event("input"));
        }
    }, []);

    // Render

    return <div className="store-managment__content">
        <div className="store-managment-settings">
            <div className="store-managment-settings__head">
                <div className="store-management-transactions__text">
                    <h2 className="store-management-transactions store-management-title">{lang == "ru" ? "Настройки" : "Settings"}</h2>
                    <p className="store-management-transactions store-management-subtitle">
                        {lang == "ru" ? "Включайте необходимые и желаемые Вами способы оплаты, отключайте те, которые не хотите принимать в своем магазине. Подключение и отключение токенов занимает одно мгновение." : "Include the necessary and desired payment methods, disable those you do not want to accept in your store. Connecting and disconnecting tokens takes one moment."}
                    </p>
                </div>
            </div>
            <div className="store-managment-settings__info">
                <h2 className="store-managment-settings__info-title title-h2">{lang == "ru" ? "Информация о магазине" : "Information about the store"}</h2>
                <div className="store-managment-settings__info-row">
                    <div className="store-managment-settings__info-box">
                        <span className="store-managment-settings__info-box-name">{lang == "ru" ? "ID проекта" : "Project ID"}</span>
                        <div className="store-managment-settings__info-box-content">
                            <span
                                className="store-managment-settings__info-box-value value-copy">{shop.id}</span>
                            <button className="store-managment-settings__info-copy btn-copy"
                                type="button">
                                <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M12.668 3.16683V12.6668C12.668 13.0868 12.5012 13.4895 12.2042 13.7864C11.9073 14.0833 11.5046 14.2502 11.0846 14.2502H4.7513C4.33138 14.2502 3.92865 14.0833 3.63172 13.7864C3.33478 13.4895 3.16797 13.0868 3.16797 12.6668V5.73341C3.16799 5.52248 3.21017 5.31368 3.29201 5.11927C3.37385 4.92487 3.49371 4.74877 3.64455 4.60133L6.26893 2.03475C6.56472 1.74552 6.96197 1.58355 7.37568 1.5835H11.0846C11.5046 1.5835 11.9073 1.75031 12.2042 2.04724C12.5012 2.34418 12.668 2.7469 12.668 3.16683Z"
                                        stroke="#0079EC" strokeWidth="1.75" strokeLinecap="round"
                                        strokeLinejoin="round" />
                                    <path
                                        d="M6.33398 14.2503V15.8337C6.33398 16.2536 6.5008 16.6563 6.79773 16.9532C7.09466 17.2502 7.49739 17.417 7.91732 17.417H14.2507C14.6706 17.417 15.0733 17.2502 15.3702 16.9532C15.6672 16.6563 15.834 16.2536 15.834 15.8337V7.12533C15.834 6.7054 15.6672 6.30267 15.3702 6.00574C15.0733 5.70881 14.6706 5.54199 14.2507 5.54199H12.6673"
                                        stroke="#0079EC" strokeWidth="1.75" strokeLinecap="round"
                                        strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div className="store-managment-settings__info-box">
                        <span className="store-managment-settings__info-box-name">{lang == "ru" ? "Текущий статус" : "Current status"}</span>
                        <div className="store-managment-settings__info-box-content">
                            <span className="store-managment-settings__info-box-status" style={{ color: shop.status == 0 ? "#76B80D" : shop.status == 1 ? "#ffd27d" : "#ff0d25" }}>
                                {shop.status == 0
                                    ? lang == "ru" ? "Активен" : "Active"
                                    : shop.status == 1
                                        ? lang == "ru" ? "На модерации" : "On moderation"
                                        : lang == "ru" ? "Отклонен" : "Rejected"}
                                <svg width="7" height="7" viewBox="0 0 7 7" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="3.5" cy="3.5" r="3.5" fill={shop.status == 0 ? "#76B80D" : shop.status == 1 ? "#ffd27d" : "#ff0d25"} />
                                </svg>
                            </span>
                        </div>
                    </div>
                </div>
                <div className="store-managment-settings__info-box">
                    <span className="store-managment-settings__info-box-name">{lang == "ru" ? "URL проекта" : "Project URL"}</span>
                    <div className="store-managment-settings__info-box-content">
                        <span className="store-managment-settings__info-box-url">
                            {shop.domain}
                        </span>
                    </div>
                </div>
                <div
                    className="store-managment-settings__info-box store-managment-settings__info-box-shop">
                    <span className="store-managment-settings__info-box-name">{lang == "ru" ? "Название магазина" : "Store name"}</span>
                    <div className="store-managment-settings__info-box-content">
                        <input
                            type="text"
                            value={changeName}
                            id="changeShopName"
                            readOnly={!changeNameStatus}
                            onInput={e => setChangeName(e.currentTarget.value)}
                            className="store-managment-settings__info-box-shop" />
                        <button
                            type="button"
                            className="store-managment-settings__info-box-shop-btn btn-main"
                            onClick={() => {
                                setChangeNameStatus(!changeNameStatus);
                                (document.querySelector("#changeShopName") as HTMLInputElement)?.focus();

                                if (!changeNameStatus && changeName != shop.name) {
                                    // Вот здесь можно отправить запрос, чтобы сохранить новое имя
                                }
                            }}>
                            {lang == "ru" ? "Изменить" : "Change"}
                        </button>
                    </div>
                </div>
            </div>
            <div className="store-managment-settings__api">
                <h2 className="store-managment-settings__info-title title-h2">{lang == "ru" ? "Интеграция с API" : "Integration with API"}</h2>
                <div
                    className="store-managment-settings__info-box store-managment-settings__info-box-api">
                    <span className="store-managment-settings__info-box-name">{lang == "ru" ? "API-ключ" : "API key"}</span>
                    <div className="store-managment-settings__info-box-content">
                        <span className="store-managment-settings__info-box-value value-copy">
                            {shop.API ? `${"*".repeat(Math.max(0, shop.API.length - 6))}${shop.API.slice(-6)}` : ""}
                        </span>
                        <button
                            type="button"
                            onClick={() => navigator.clipboard.writeText(shop.API)}
                            className="store-managment-settings__info-copy btn-copy">
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M12.668 3.16683V12.6668C12.668 13.0868 12.5012 13.4895 12.2042 13.7864C11.9073 14.0833 11.5046 14.2502 11.0846 14.2502H4.7513C4.33138 14.2502 3.92865 14.0833 3.63172 13.7864C3.33478 13.4895 3.16797 13.0868 3.16797 12.6668V5.73341C3.16799 5.52248 3.21017 5.31368 3.29201 5.11927C3.37385 4.92487 3.49371 4.74877 3.64455 4.60133L6.26893 2.03475C6.56472 1.74552 6.96197 1.58355 7.37568 1.5835H11.0846C11.5046 1.5835 11.9073 1.75031 12.2042 2.04724C12.5012 2.34418 12.668 2.7469 12.668 3.16683Z"
                                    stroke="#0079EC" strokeWidth="1.75" strokeLinecap="round"
                                    strokeLinejoin="round"></path>
                                <path
                                    d="M6.33398 14.2503V15.8337C6.33398 16.2536 6.5008 16.6563 6.79773 16.9532C7.09466 17.2502 7.49739 17.417 7.91732 17.417H14.2507C14.6706 17.417 15.0733 17.2502 15.3702 16.9532C15.6672 16.6563 15.834 16.2536 15.834 15.8337V7.12533C15.834 6.7054 15.6672 6.30267 15.3702 6.00574C15.0733 5.70881 14.6706 5.54199 14.2507 5.54199H12.6673"
                                    stroke="#0079EC" strokeWidth="1.75" strokeLinecap="round"
                                    strokeLinejoin="round"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                <div className="store-managment-settings__api-btns">
                    <button className="store-managment-settings__api-btn-key btn-main"
                        type="button">{lang == "ru" ? "Регенирировать ключ" : "Regenerate key"}</button>

                    <Link href="" target="_blank">
                        <button className="store-managment-settings__api-btn-api btn-border"
                            type="button">{lang == "ru" ? "Документация API" : "API documentation"}</button>
                    </Link>
                </div>
            </div>
            <div className="store-managment-settings__payment">
                <h2 className="store-managment-settings__payment-title title-h2">{lang == "ru" ? "Точность оплаты" : "Payment accuracy"}</h2>
                <div className="store-managment-settings__payment-warning">
                    <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M9.50065 1.5835C5.13065 1.5835 1.58398 5.13016 1.58398 9.50016C1.58398 13.8702 5.13065 17.4168 9.50065 17.4168C13.8707 17.4168 17.4173 13.8702 17.4173 9.50016C17.4173 5.13016 13.8707 1.5835 9.50065 1.5835ZM10.2923 13.4585H8.70898V8.7085H10.2923V13.4585ZM10.2923 7.12516H8.70898V5.54183H10.2923V7.12516Z"
                            fill="#0079EC" />
                    </svg>
                    <p className="store-managment-settings__payment-warning-text">
                        {lang == "ru" ? "Установите допустимое отклонение итоговой суммы от суммы по счету. Если итоговая сумма будет превысит допустимое отклонение, тогда счет будет считаться неоплаченным" : "Set the allowable deviation of the final amount from the amount on the invoice. If the final amount exceeds the allowable deviation, the invoice will be considered unpaid"}
                    </p>
                </div>

                <div className="slider-container">
                    <div className="slider-tooltip" id="tooltip">5</div>
                    <div className="slider-track">
                        <div className="slider-progress" id="progress"></div>
                        <div className="slider-point start-point" data-value="0"></div>
                        <div className="slider-point middle-point" data-value="10" style={{ left: "10%" }}></div>
                        <div className="slider-point middle-point" data-value="20" style={{ left: "20%" }}></div>
                        <div className="slider-point middle-point" data-value="30" style={{ left: "30%" }}></div>
                        <div className="slider-point middle-point" data-value="40" style={{ left: "40%" }}></div>
                        <div className="slider-point middle-point" data-value="50" style={{ left: "50%" }}></div>
                        <div className="slider-point middle-point" data-value="60" style={{ left: "60%" }}></div>
                        <div className="slider-point middle-point" data-value="70" style={{ left: "70%" }}></div>
                        <div className="slider-point middle-point" data-value="80" style={{ left: "80%" }}></div>
                        <div className="slider-point middle-point" data-value="90" style={{ left: "90%" }}></div>
                        <div className="slider-point end-point" data-value="100"></div>
                    </div>
                    <input
                        min="0"
                        max="100"
                        step="10"
                        id="slider"
                        type="range"
                        defaultValue="50"
                        className="slider-input" />
                </div>
            </div>
        </div>
    </div>
}