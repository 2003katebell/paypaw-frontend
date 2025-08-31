// Code
// Imports

"use client";

import { useRouter } from "next/navigation";
import { InputMask } from "@react-input/mask";

// Components

import { useContextState } from "@/components/Layout";

// Content

export default function Code() {
    const router = useRouter();
    const { lang } = useContextState();

    return <>
        <div className="authorization__head">
            <h1 className="authorization__title title-h1">{lang == "ru" ? "Введите код с почты" : "Enter the code from the email"}</h1>
            <p className="authorization__subtitle">{lang == "ru" ? "На вашу электронную почту отправлено письмо с кодом" : "A letter with the code has been sent to your email"}</p>
        </div>
        <form
            className="authorization__form"
            onSubmit={async e => {
                e.preventDefault();

                const code = (document.querySelector("input[name='code']") as HTMLInputElement);

                const response = await fetch("/", {
                    method: "POST",
                    body: JSON.stringify({ code: code?.value })
                });

                if (response.ok) router.push("/dashboard");
                if (!response.ok) code.setCustomValidity(lang == "ru" ? "Неверный код" : "Invalid code");
            }}>
            <div className="authorization__form-inputs">
                <label className="modal-form__label">
                    <span className="modal-form__name">{lang == "ru" ? "Код с почты" : "Code from the email"}</span>
                    <div className="modal-form__row">
                        <div className="modal-form__row-left">
                            <InputMask
                                required
                                type="text"
                                name="code"
                                mask="___-___"
                                placeholder="690-604"
                                replacement={{ _: /\d/ }}
                                className="modal-form__input" />
                        </div>
                        <div className="modal-form__row-right">
                            <button className="send-new" type="button">
                                {lang == "ru" ? "Выслать новый" : "Send new"}
                            </button>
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
    </>
}