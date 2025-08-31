// Auth
// Imports

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

// Components

import { useContextState } from "@/components/Layout";

// Content

export default function Auth() {
    // Variables

    const router = useRouter();
    const { lang } = useContextState();

    // Render

    return <>
        <div className="authorization__head">
            <h1 className="authorization__title title-h1">{lang == "ru" ? "Вход в личный кабинет" : "Login to your account"}</h1>
            <p className="authorization__subtitle">{lang == "ru" ? "Введите данные аккаунта или создайте новый прямо сейчас" : "Enter your account data or create a new one right now"}
            </p>
        </div>
        <form
            className="authorization__form"
            onSubmit={async e => {
                e.preventDefault();

                const email = (document.querySelector("input[name='email']") as HTMLInputElement);
                const password = (document.querySelector("input[name='password']") as HTMLInputElement);

                const response = await fetch("/", {
                    method: "POST",
                    body: JSON.stringify({ email: email?.value, password: password?.value })
                });

                if (response.ok) router.push("/dashboard");
                if (response.status == 401) {
                    email.setCustomValidity(lang == "ru" ? "Неверная почта или пароль" : "Invalid email or password");
                    password.setCustomValidity(lang == "ru" ? "Неверная почта или пароль" : "Invalid email or password");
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
                    <span className="modal-form__name">{lang == "ru" ? "Пароль" : "Password"}</span>
                    <div className="modal-form__row">
                        <div className="modal-form__row-left">
                            <input
                                required
                                minLength={8}
                                type="password"
                                name="password"
                                placeholder={lang == "ru" ? "Пароль" : "Password"}
                                className="modal-form__input" />
                        </div>
                        <div className="modal-form__row-right">
                        </div>
                    </div>
                </label>
            </div>
            <button className="authorization__form-btn btn-main" type="submit">
                {lang == "ru" ? "Войти в личный кабинет" : "Login to your account"}
                <svg width="21" height="21" viewBox="0 0 21 21" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M13.3921 4.42102L12.0489 5.94492L15.1617 9.44302L2.2106 9.45699L2.21251 11.6064L15.1284 11.5924L12.0679 15.0636L13.4168 16.5789L18.7896 10.4855L13.3921 4.42102Z"
                        fill="white" />
                </svg>
            </button>
        </form>
        <div className="authorization__bottom">
            <span className="authorization__text">{lang == "ru" ? "Еще нет аккаунта?" : "Don't have an account?"}</span>
            <Link href="/auth/registration" className="authorization__link">
                {lang == "ru" ? "Создать аккаунт" : "Create an account"}
            </Link>
        </div>
    </>
}