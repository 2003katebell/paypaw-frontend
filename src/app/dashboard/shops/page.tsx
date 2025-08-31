// Shops
// Imports

"use client";

import Link from "next/link";

// Components

import { useContextState } from "@/components/Layout";

// Data
// Статусы: 0 - Активен, 1 - На модерации, 2 - Отклонен

const data = [
    {
        id: 0,
        name: "BomjCraft",
        domain: "https://bomjcraft.xyz/",
        status: 0,
        creationTime: "18.08.2024 12:53"
    },
    {
        id: 1,
        name: "BomjCraft",
        domain: "https://bomjcraft.xyz/",
        status: 1,
        creationTime: "18.08.2024 12:53"
    },
    {
        id: 2,
        name: "BomjCraft",
        domain: "https://bomjcraft.xyz/",
        status: 2,
        creationTime: "18.08.2024 12:53"
    }
];

// Content

export default function Shops() {
    const { lang } = useContextState();

    return <main className="main main-padd">
        <div className="pagination">
            <div className="pagination__container container">
                <div className="pagination__inner">
                    <ul className="pagination__list">
                        <li className="pagination__item">
                            <Link href="/dashboard" className="pagination__item-link">{lang == "ru" ? "Дэшборд" : "Dashboard"}</Link>
                        </li>
                        <li className="pagination__item">
                            <span className="pagination__item-link">{lang == "ru" ? "Мои магазины" : "My shops"}</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <section className="page__my-servers">
            <div className="my-servers__container container">
                <div className="my-servers__inner">
                    <div className="my-servers__head">
                        <h1 className="my-servers__title title-h1">{lang == "ru" ? "Мои магазины" : "My shops"}</h1>
                        <Link href="/dashboard/shops/create" className="my-servers__btn btn-main">
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M8.70866 3.16666H10.292V8.70832H15.8337V10.2917H10.292V15.8333H8.70866V10.2917H3.16699V8.70832H8.70866V3.16666Z"
                                    fill="white" />
                            </svg>
                            {lang == "ru" ? "Новый мерчант" : "New merchant"}
                        </Link>
                    </div>
                    <div className="my-servers__table">
                        <div className="my-servers__table-head">
                            <div className="my-servers__table-head-box my-servers__table-name">{lang == "ru" ? "Наименование магазина" : "Shop name"}</div>
                            <div className="my-servers__table-head-box my-servers__table-status">{lang == "ru" ? "Статус" : "Status"}</div>
                            <div className="my-servers__table-head-box my-servers__table-date">{lang == "ru" ? "Время создания" : "Creation time"}</div>
                            <div className="my-servers__table-head-box my-servers__table-action">{lang == "ru" ? "Действие" : "Action"}</div>
                        </div>
                        <div className="my-servers__table-main">
                            {data.map(item => <div className="my-servers__table-row" key={item.id}>
                                <div className="my-servers__table-box my-servers__table-name">
                                    <div className="my-servers__table-name-content">
                                        <div className="my-servers__table-name-img">
                                            <svg width="50" height="50" viewBox="0 0 50 50" fill="none"
                                                xmlns="http://www.w3.org/2000/svg">
                                                <rect width="50" height="50" rx="25" fill="#0079EC" />
                                                <path
                                                    d="M37.393 22.1625L36.793 20.0875L35.4055 16.125C35.1737 15.4432 34.7372 14.8496 34.1555 14.425C33.5666 13.9989 32.8574 13.7713 32.1305 13.775H17.793C17.0651 13.7736 16.3548 13.9992 15.7611 14.4204C15.1673 14.8416 14.7197 15.4375 14.4805 16.125L13.068 20.1375L12.493 22.1625C12.4815 22.2496 12.4815 22.3379 12.493 22.425C12.4972 23.2985 12.7391 24.1544 13.1928 24.9009C13.6464 25.6474 14.2946 26.2564 15.068 26.6625V32.7C15.0647 33.1639 15.1536 33.6237 15.3296 34.0529C15.5055 34.4821 15.765 34.872 16.093 35.2C16.7587 35.8578 17.6572 36.2262 18.593 36.225H31.443C31.9048 36.2267 32.3622 36.1369 32.7891 35.961C33.2161 35.7851 33.6039 35.5264 33.9304 35.1999C34.2569 34.8734 34.5156 34.4855 34.6915 34.0586C34.8674 33.6317 34.9572 33.1742 34.9555 32.7125V26.675C35.6293 26.3274 36.2084 25.8212 36.643 25.2C37.2153 24.3928 37.5212 23.427 37.518 22.4375C37.4838 22.3426 37.442 22.2507 37.393 22.1625ZM28.7805 32.6625H21.068C20.7365 32.6625 20.4186 32.5308 20.1841 32.2964C19.9497 32.062 19.818 31.744 19.818 31.4125C19.818 31.081 19.9497 30.763 20.1841 30.5286C20.4186 30.2942 20.7365 30.1625 21.068 30.1625H28.7805C29.112 30.1625 29.43 30.2942 29.6644 30.5286C29.8988 30.763 30.0305 31.081 30.0305 31.4125C30.0305 31.744 29.8988 32.062 29.6644 32.2964C29.43 32.5308 29.112 32.6625 28.7805 32.6625ZM35.0305 24.1C34.678 24.5988 34.1805 24.975 33.6055 25.175C33.1726 25.3218 32.7108 25.3632 32.2586 25.2958C31.8065 25.2284 31.3769 25.0542 31.0055 24.7875C30.6318 24.5237 30.3252 24.176 30.1103 23.7722C29.8954 23.3684 29.7781 22.9198 29.768 22.4625C29.768 22.2139 29.6693 21.9754 29.4934 21.7996C29.3176 21.6238 29.0792 21.525 28.8305 21.525C28.5819 21.525 28.3434 21.6238 28.1676 21.7996C27.9918 21.9754 27.893 22.2139 27.893 22.4625V22.525C27.8837 22.8406 27.8247 23.1528 27.718 23.45C27.5082 24.0139 27.1336 24.5017 26.643 24.85C26.1592 25.1996 25.5774 25.3877 24.9805 25.3875C24.3746 25.3887 23.7835 25.2001 23.2902 24.8481C22.797 24.4961 22.4264 23.9984 22.2305 23.425C22.1157 23.1344 22.0563 22.8249 22.0555 22.5125C22.0555 22.2639 21.9568 22.0254 21.7809 21.8496C21.6051 21.6738 21.3667 21.575 21.118 21.575C20.8694 21.575 20.6309 21.6738 20.4551 21.8496C20.2793 22.0254 20.1805 22.2639 20.1805 22.5125C20.1704 22.9716 20.0533 23.4219 19.8384 23.8277C19.6236 24.2335 19.317 24.5836 18.943 24.85C18.45 25.2 17.8602 25.3879 17.2555 25.3875C16.9277 25.3781 16.6032 25.3191 16.293 25.2125C15.7215 25.017 15.2269 24.6449 14.8805 24.15C14.561 23.6941 14.3788 23.1562 14.3555 22.6L14.868 20.75L16.2555 16.8C16.3674 16.4782 16.5768 16.1993 16.8546 16.0021C17.1324 15.8049 17.4648 15.6993 17.8055 15.7H32.143C32.4805 15.705 32.8118 15.81 33.093 16C33.3668 16.2 33.5718 16.4788 33.6805 16.8L35.0555 20.7L35.593 22.6C35.5408 23.145 35.3373 23.6645 35.0055 24.1H35.0305Z"
                                                    fill="white" />
                                            </svg>
                                        </div>
                                        <div className="my-servers__table-name-body">
                                            <h4 className="my-servers__table-name-title">{item.name}</h4>
                                            <Link
                                                target="_blank"
                                                href={item.domain}
                                                className="my-servers__table-name-link">
                                                {item.domain}
                                                <svg width="17" height="17" viewBox="0 0 17 17" fill="none"
                                                    xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                        d="M9.41572 2.80502C9.72862 2.48712 10.1013 2.2343 10.5124 2.06115C10.9235 1.888 11.3648 1.79794 11.8108 1.79617C12.2569 1.7944 12.6989 1.88095 13.1113 2.05083C13.5238 2.22071 13.8985 2.47055 14.2139 2.78596C14.5293 3.10137 14.7792 3.4761 14.949 3.88854C15.1189 4.30098 15.2055 4.74297 15.2037 5.18902C15.2019 5.63508 15.1119 6.07637 14.9387 6.48744C14.7656 6.89852 14.5128 7.27125 14.1948 7.58415L12.0486 9.7304L11.0463 8.72952L13.1926 6.58256C13.5608 6.21454 13.7677 5.71532 13.7678 5.19473C13.768 4.67414 13.5613 4.17481 13.1933 3.80661C12.8252 3.4384 12.326 3.23146 11.8054 3.23133C11.2848 3.2312 10.7855 3.43788 10.4173 3.8059L8.27035 5.95286L7.26876 4.95127L9.41572 2.80502ZM10.9174 7.08336L7.08176 10.9183L6.08018 9.91669L9.9151 6.08177L10.9174 7.08336ZM5.95197 8.27052L3.80572 10.4175C3.43751 10.7857 3.23066 11.2851 3.23066 11.8058C3.23066 12.3265 3.43751 12.8259 3.80572 13.1941C4.17393 13.5624 4.67333 13.7692 5.19406 13.7692C5.71478 13.7692 6.21418 13.5624 6.58239 13.1941L8.72864 11.0472L9.73022 12.0488L7.58397 14.195C6.95022 14.8289 6.09063 15.185 5.19431 15.1851C4.29798 15.1851 3.43834 14.8291 2.80449 14.1954C2.17065 13.5616 1.81452 12.702 1.81445 11.8057C1.81439 10.9094 2.17039 10.0497 2.80414 9.4159L4.95039 7.26965L5.95197 8.27052Z"
                                                        fill="#0079EC" />
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="my-servers__table-box my-servers__table-status">
                                    <span className="my-servers__table-box-mob">{lang == "ru" ? "Статус" : "Status"}</span>
                                    <span className={`my-servers__table-status-value status-${item.status == 0 ? "active" : item.status == 1 ? "moder" : "rejected"}`}>
                                        {item.status == 0
                                            ? lang == "ru" ? "Активен" : "Active"
                                            : item.status == 1
                                                ? lang == "ru" ? "На модерации" : "On moderation"
                                                : lang == "ru" ? "Отклонен" : "Rejected"}
                                    </span>
                                </div>
                                <div className="my-servers__table-box my-servers__table-date">
                                    <span className="my-servers__table-box-mob">{lang == "ru" ? "Время создания" : "Creation time"}</span>
                                    <span className="my-servers__table-date-value">{item.creationTime}</span>
                                </div>
                                <div className="my-servers__table-box my-servers__table-action">
                                    <Link href={`/dashboard/shops/${item.id}`} className="my-servers__table-action-link">
                                        {lang == "ru" ? "Панель управления" : "Control panel"}
                                        <svg width="17" height="18" viewBox="0 0 17 18" fill="none"
                                            xmlns="http://www.w3.org/2000/svg">
                                            <path
                                                d="M10.8415 4.07892L9.7542 5.31255L12.2741 8.14434L1.78988 8.15565L1.79143 9.89561L12.2471 9.8843L9.76962 12.6943L10.8616 13.921L15.2109 8.98822L10.8415 4.07892Z"
                                                fill="white" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
}