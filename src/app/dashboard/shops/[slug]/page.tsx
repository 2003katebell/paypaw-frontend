// Statitics
// Imports

import { redirect } from "next/navigation";

// Components

import StatisticsComponent from "@/components/Dashboard/Shop/Pages/Statistics";

// Data

const data = [
    {
        id: 0,
        name: "BomjCraft",
        charts: {
            income: {
                day: [
                    {
                        time: "03:00",
                        value: 600
                    },
                    {
                        time: "06:00",
                        value: 900
                    },
                    {
                        time: "09:00",
                        value: 500
                    },
                    {
                        time: "12:00",
                        value: 1200
                    },
                    {
                        time: "15:00",
                        value: 900
                    },
                    {
                        time: "18:00",
                        value: 1000
                    },
                    {
                        time: "21:00",
                        value: 1100
                    },
                    {
                        time: "00:00",
                        value: 1500
                    }
                ],
                week: [
                    {
                        time: "01.01.2025",
                        value: 7000
                    },
                    {
                        time: "2.01.2025",
                        value: 9000
                    },
                    {
                        time: "3.01.2025",
                        value: 8000
                    },
                    {
                        time: "4.01.2025",
                        value: 10000
                    },
                    {
                        time: "5.01.2025",
                        value: 14000
                    },
                    {
                        time: "6.02.2025",
                        value: 10000
                    },
                    {
                        time: "7.02.2025",
                        value: 12000
                    },
                    {
                        time: "8.02.2025",
                        value: 15000
                    }
                ],
                month: [
                    {
                        time: "01.01.2025",
                        value: 17000
                    },
                    {
                        time: "02.01.2025",
                        value: 19000
                    },
                    {
                        time: "03.01.2025",
                        value: 18000
                    },
                    {
                        time: "04.01.2025",
                        value: 20000
                    },
                    {
                        time: "05.01.2025",
                        value: 34000
                    },
                    {
                        time: "06.01.2025",
                        value: 20000
                    },
                    {
                        time: "07.01.2025",
                        value: 32000
                    },
                    {
                        time: "08.01.2025",
                        value: 25000
                    },
                    {
                        time: "09.01.2025",
                        value: 25000
                    },
                    {
                        time: "10.01.2025",
                        value: 25000
                    },
                    {
                        time: "11.01.2025",
                        value: 22000
                    },
                    {
                        time: "12.01.2025",
                        value: 27000
                    },
                    {
                        time: "13.01.2025",
                        value: 28000
                    },
                    {
                        time: "14.01.2025",
                        value: 25000
                    },
                    {
                        time: "15.01.2025",
                        value: 21000
                    },
                    {
                        time: "16.01.2025",
                        value: 30000
                    },
                    {
                        time: "17.01.2025",
                        value: 31000
                    },
                    {
                        time: "18.01.2025",
                        value: 29000
                    },
                    {
                        time: "19.01.2025",
                        value: 25000
                    },
                    {
                        time: "20.01.2025",
                        value: 29000
                    },
                    {
                        time: "21.01.2025",
                        value: 27000
                    },
                    {
                        time: "22.01.2025",
                        value: 28000
                    },
                    {
                        time: "23.01.2025",
                        value: 35000
                    },
                    {
                        time: "24.01.2025",
                        value: 36000
                    },
                    {
                        time: "25.01.2025",
                        value: 39000
                    },
                    {
                        time: "26.01.2025",
                        value: 40000
                    },
                    {
                        time: "27.01.2025",
                        value: 35000
                    },
                    {
                        time: "28.01.2025",
                        value: 40000
                    },
                    {
                        time: "29.01.2025",
                        value: 50000
                    },
                    {
                        time: "30.01.2025",
                        value: 45000
                    }
                ],
                year: [
                    {
                        time: "01.01.2025",
                        value: 100000
                    },
                    {
                        time: "01.02.2025",
                        value: 150000
                    },
                    {
                        time: "01.03.2025",
                        value: 120000
                    },
                    {
                        time: "01.04.2025",
                        value: 130000
                    },
                    {
                        time: "01.05.2025",
                        value: 140000
                    },
                    {
                        time: "01.06.2025",
                        value: 150000
                    },
                    {
                        time: "01.07.2025",
                        value: 160000
                    },
                    {
                        time: "01.08.2025",
                        value: 170000
                    },
                    {
                        time: "01.09.2025",
                        value: 180000
                    },
                    {
                        time: "01.10.2025",
                        value: 150000
                    },
                    {
                        time: "01.11.2025",
                        value: 160000
                    },
                    {
                        time: "01.12.2025",
                        value: 180000
                    }
                ],
                all: [
                    {
                        time: "2024",
                        value: 100000
                    },
                    {
                        time: "2025",
                        value: 150000
                    }
                ]
            },
            transactions: {
                quarter: {
                    total: 150000,
                    tokens: 50000,
                    stablecoins: 100000
                },
                month: {
                    total: 75000,
                    tokens: 25000,
                    stablecoins: 50000
                },
                year: {
                    total: 400000,
                    tokens: 20000,
                    stablecoins: 20000
                },
                all: {
                    total: 500000,
                    tokens: 250000,
                    stablecoins: 250000
                }
            },
            currency: {
                tokens: {
                    usdt: 53,
                    usdc: 20,
                    bitcoin: 18,
                    ethereum: 6,
                    monero: 3
                },
                stablecoins: {
                    usd: 48,
                    eur: 25,
                    rub: 15,
                    uah: 12,
                    bny: 10
                }
            }
        }
    },
    {
        id: 1,
        name: "BomjCraft",
        charts: {
            income: {
                day: [
                    {
                        time: "03:00",
                        value: 600
                    },
                    {
                        time: "06:00",
                        value: 900
                    },
                    {
                        time: "09:00",
                        value: 500
                    },
                    {
                        time: "12:00",
                        value: 1200
                    },
                    {
                        time: "15:00",
                        value: 900
                    },
                    {
                        time: "18:00",
                        value: 1000
                    },
                    {
                        time: "21:00",
                        value: 1100
                    },
                    {
                        time: "00:00",
                        value: 1500
                    }
                ],
                week: [
                    {
                        time: "01.01.2025",
                        value: 7000
                    },
                    {
                        time: "2.01.2025",
                        value: 9000
                    },
                    {
                        time: "3.01.2025",
                        value: 8000
                    },
                    {
                        time: "4.01.2025",
                        value: 10000
                    },
                    {
                        time: "5.01.2025",
                        value: 14000
                    },
                    {
                        time: "6.02.2025",
                        value: 10000
                    },
                    {
                        time: "7.02.2025",
                        value: 12000
                    },
                    {
                        time: "8.02.2025",
                        value: 15000
                    }
                ],
                month: [
                    {
                        time: "01.01.2025",
                        value: 17000
                    },
                    {
                        time: "02.01.2025",
                        value: 19000
                    },
                    {
                        time: "03.01.2025",
                        value: 18000
                    },
                    {
                        time: "04.01.2025",
                        value: 20000
                    },
                    {
                        time: "05.01.2025",
                        value: 34000
                    },
                    {
                        time: "06.01.2025",
                        value: 20000
                    },
                    {
                        time: "07.01.2025",
                        value: 32000
                    },
                    {
                        time: "08.01.2025",
                        value: 25000
                    },
                    {
                        time: "09.01.2025",
                        value: 25000
                    },
                    {
                        time: "10.01.2025",
                        value: 25000
                    },
                    {
                        time: "11.01.2025",
                        value: 22000
                    },
                    {
                        time: "12.01.2025",
                        value: 27000
                    },
                    {
                        time: "13.01.2025",
                        value: 28000
                    },
                    {
                        time: "14.01.2025",
                        value: 25000
                    },
                    {
                        time: "15.01.2025",
                        value: 21000
                    },
                    {
                        time: "16.01.2025",
                        value: 30000
                    },
                    {
                        time: "17.01.2025",
                        value: 31000
                    },
                    {
                        time: "18.01.2025",
                        value: 29000
                    },
                    {
                        time: "19.01.2025",
                        value: 25000
                    },
                    {
                        time: "20.01.2025",
                        value: 29000
                    },
                    {
                        time: "21.01.2025",
                        value: 27000
                    },
                    {
                        time: "22.01.2025",
                        value: 28000
                    },
                    {
                        time: "23.01.2025",
                        value: 35000
                    },
                    {
                        time: "24.01.2025",
                        value: 36000
                    },
                    {
                        time: "25.01.2025",
                        value: 39000
                    },
                    {
                        time: "26.01.2025",
                        value: 40000
                    },
                    {
                        time: "27.01.2025",
                        value: 35000
                    },
                    {
                        time: "28.01.2025",
                        value: 40000
                    },
                    {
                        time: "29.01.2025",
                        value: 50000
                    },
                    {
                        time: "30.01.2025",
                        value: 45000
                    }
                ],
                year: [
                    {
                        time: "01.01.2025",
                        value: 100000
                    },
                    {
                        time: "01.02.2025",
                        value: 150000
                    },
                    {
                        time: "01.03.2025",
                        value: 120000
                    },
                    {
                        time: "01.04.2025",
                        value: 130000
                    },
                    {
                        time: "01.05.2025",
                        value: 140000
                    },
                    {
                        time: "01.06.2025",
                        value: 150000
                    },
                    {
                        time: "01.07.2025",
                        value: 160000
                    },
                    {
                        time: "01.08.2025",
                        value: 170000
                    },
                    {
                        time: "01.09.2025",
                        value: 180000
                    },
                    {
                        time: "01.10.2025",
                        value: 150000
                    },
                    {
                        time: "01.11.2025",
                        value: 160000
                    },
                    {
                        time: "01.12.2025",
                        value: 180000
                    }
                ],
                all: [
                    {
                        time: "2024",
                        value: 100000
                    },
                    {
                        time: "2025",
                        value: 150000
                    }
                ]
            },
            transactions: {
                quarter: {
                    total: 150000,
                    tokens: 50000,
                    stablecoins: 100000
                },
                month: {
                    total: 75000,
                    tokens: 25000,
                    stablecoins: 50000
                },
                year: {
                    total: 400000,
                    tokens: 20000,
                    stablecoins: 20000
                },
                all: {
                    total: 500000,
                    tokens: 250000,
                    stablecoins: 250000
                }
            },
            currency: {
                tokens: {
                    usdt: 53,
                    usdc: 20,
                    bitcoin: 18,
                    ethereum: 6,
                    monero: 3
                },
                stablecoins: {
                    usd: 48,
                    eur: 25,
                    rub: 15,
                    uah: 12,
                    bny: 10
                }
            }
        }
    },
    {
        id: 2,
        name: "BomjCraft",
        charts: {
            income: {
                day: [
                    {
                        time: "03:00",
                        value: 600
                    },
                    {
                        time: "06:00",
                        value: 900
                    },
                    {
                        time: "09:00",
                        value: 500
                    },
                    {
                        time: "12:00",
                        value: 1200
                    },
                    {
                        time: "15:00",
                        value: 900
                    },
                    {
                        time: "18:00",
                        value: 1000
                    },
                    {
                        time: "21:00",
                        value: 1100
                    },
                    {
                        time: "00:00",
                        value: 1500
                    }
                ],
                week: [
                    {
                        time: "01.01.2025",
                        value: 7000
                    },
                    {
                        time: "2.01.2025",
                        value: 9000
                    },
                    {
                        time: "3.01.2025",
                        value: 8000
                    },
                    {
                        time: "4.01.2025",
                        value: 10000
                    },
                    {
                        time: "5.01.2025",
                        value: 14000
                    },
                    {
                        time: "6.02.2025",
                        value: 10000
                    },
                    {
                        time: "7.02.2025",
                        value: 12000
                    },
                    {
                        time: "8.02.2025",
                        value: 15000
                    }
                ],
                month: [
                    {
                        time: "01.01.2025",
                        value: 17000
                    },
                    {
                        time: "02.01.2025",
                        value: 19000
                    },
                    {
                        time: "03.01.2025",
                        value: 18000
                    },
                    {
                        time: "04.01.2025",
                        value: 20000
                    },
                    {
                        time: "05.01.2025",
                        value: 34000
                    },
                    {
                        time: "06.01.2025",
                        value: 20000
                    },
                    {
                        time: "07.01.2025",
                        value: 32000
                    },
                    {
                        time: "08.01.2025",
                        value: 25000
                    },
                    {
                        time: "09.01.2025",
                        value: 25000
                    },
                    {
                        time: "10.01.2025",
                        value: 25000
                    },
                    {
                        time: "11.01.2025",
                        value: 22000
                    },
                    {
                        time: "12.01.2025",
                        value: 27000
                    },
                    {
                        time: "13.01.2025",
                        value: 28000
                    },
                    {
                        time: "14.01.2025",
                        value: 25000
                    },
                    {
                        time: "15.01.2025",
                        value: 21000
                    },
                    {
                        time: "16.01.2025",
                        value: 30000
                    },
                    {
                        time: "17.01.2025",
                        value: 31000
                    },
                    {
                        time: "18.01.2025",
                        value: 29000
                    },
                    {
                        time: "19.01.2025",
                        value: 25000
                    },
                    {
                        time: "20.01.2025",
                        value: 29000
                    },
                    {
                        time: "21.01.2025",
                        value: 27000
                    },
                    {
                        time: "22.01.2025",
                        value: 28000
                    },
                    {
                        time: "23.01.2025",
                        value: 35000
                    },
                    {
                        time: "24.01.2025",
                        value: 36000
                    },
                    {
                        time: "25.01.2025",
                        value: 39000
                    },
                    {
                        time: "26.01.2025",
                        value: 40000
                    },
                    {
                        time: "27.01.2025",
                        value: 35000
                    },
                    {
                        time: "28.01.2025",
                        value: 40000
                    },
                    {
                        time: "29.01.2025",
                        value: 50000
                    },
                    {
                        time: "30.01.2025",
                        value: 45000
                    }
                ],
                year: [
                    {
                        time: "01.01.2025",
                        value: 100000
                    },
                    {
                        time: "01.02.2025",
                        value: 150000
                    },
                    {
                        time: "01.03.2025",
                        value: 120000
                    },
                    {
                        time: "01.04.2025",
                        value: 130000
                    },
                    {
                        time: "01.05.2025",
                        value: 140000
                    },
                    {
                        time: "01.06.2025",
                        value: 150000
                    },
                    {
                        time: "01.07.2025",
                        value: 160000
                    },
                    {
                        time: "01.08.2025",
                        value: 170000
                    },
                    {
                        time: "01.09.2025",
                        value: 180000
                    },
                    {
                        time: "01.10.2025",
                        value: 150000
                    },
                    {
                        time: "01.11.2025",
                        value: 160000
                    },
                    {
                        time: "01.12.2025",
                        value: 180000
                    }
                ],
                all: [
                    {
                        time: "2024",
                        value: 100000
                    },
                    {
                        time: "2025",
                        value: 150000
                    }
                ]
            },
            transactions: {
                quarter: {
                    total: 150000,
                    tokens: 50000,
                    stablecoins: 100000
                },
                month: {
                    total: 75000,
                    tokens: 25000,
                    stablecoins: 50000
                },
                year: {
                    total: 400000,
                    tokens: 20000,
                    stablecoins: 20000
                },
                all: {
                    total: 500000,
                    tokens: 250000,
                    stablecoins: 250000
                }
            },
            currency: {
                tokens: {
                    usdt: 53,
                    usdc: 20,
                    bitcoin: 18,
                    ethereum: 6,
                    monero: 3
                },
                stablecoins: {
                    usd: 48,
                    eur: 25,
                    rub: 15,
                    uah: 12,
                    bny: 10
                }
            }
        }
    }
];

// Content

export default async function Statitics({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const shop = data.find(item => item.id == Number(slug));
    if (!shop) return redirect("/dashboard/shops");

    return <StatisticsComponent shop={shop} />
}