// Registration
// Imports

"use client";

import Link from "next/link";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Components

import { useContextState } from "@/components/Layout";

// Content

export default function Registration() {
    // Variables

    const router = useRouter();
    const { lang } = useContextState();

    const [password, setPassword] = useState("");
    const [passwordRepeat, setPasswordRepeat] = useState("");
    const [passwordStatus, setPasswordStatus] = useState(false);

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
        <div className="authorization__head">
            <h1 className="authorization__title title-h1">{lang == "ru" ? "Создание личного кабинета" : "Create your account"}</h1>
            <p className="authorization__subtitle">{lang == "ru" ? "Заполните поля ниже, чтобы создать новый личный кабинет" : "Fill in the fields below to create a new personal account"}
            </p>
        </div>
        <form 
        className="authorization__form"
        onSubmit={async e => {
            e.preventDefault();

            const email = (document.querySelector("input[name='email']") as HTMLInputElement);
            const password = (document.querySelector("input[name='new-password']") as HTMLInputElement);

            const response = await fetch("/", {
                method: "POST",
                body: JSON.stringify({ email: email?.value, password: password?.value })
            });

            if (response.ok) router.push("/dashboard/code");
            if (!response.ok) {
                email.setCustomValidity(lang == "ru" ? "Неправильная почта или пароль" : "Invalid email or password");
                password.setCustomValidity(lang == "ru" ? "Неправильная почта или пароль" : "Invalid email or password");
            }

        }}>
            <div className="authorization__form-inputs">
                <label className="modal-form__label">
                    <span className="modal-form__name">{lang == "ru" ? "Электронная почта" : "Email"}</span>
                    <div className="modal-form__row">
                        <div className="modal-form__row-left">
                            <input
                                required
                                type="email"
                                name="email"
                                minLength={4}
                                className="modal-form__input"
                                placeholder="username@gmail.com" />
                        </div>
                        <div className="modal-form__row-right">
                        </div>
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
            </div>
            <button className="authorization__form-btn btn-main" type="submit">
                {lang == "ru" ? "Продолжить" : "Continue"}
                <svg width="21" height="21" viewBox="0 0 21 21" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M13.3921 4.42102L12.0489 5.94492L15.1617 9.44302L2.2106 9.45699L2.21251 11.6064L15.1284 11.5924L12.0679 15.0636L13.4168 16.5789L18.7896 10.4855L13.3921 4.42102Z"
                        fill="white" />
                </svg>
            </button>
        </form>
        <div className="authorization__bottom">
            <span className="authorization__text">{lang == "ru" ? "Уже есть аккаунт?" : "Already have an account?"}</span>
            <Link href="/auth" className="authorization__link">
                {lang == "ru" ? "Авторизоваться" : "Login"}
            </Link>
        </div>
    </>
}