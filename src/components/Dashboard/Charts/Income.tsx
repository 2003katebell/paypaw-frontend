// Chart Income
// Imports

import {
    Area,
    XAxis,
    Tooltip,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

// Content

export default function ChartIncome({
    tab,
    lang,
    data
}: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data: any
    tab: number
    lang: "ru" | "en"
}) {
    // Tooltip
    // Tabs

    const tabs = {
        ru: {
            current: ["В этот день", "На этой неделе", "В этом месяце", "В этом году", "За все время"],
            before: ["В прошлый день", "Прошлая неделя", "Прошлый месяц", "Прошлый год", "За все время"]
        },
        en: {
            current: ["Today", "This week", "This month", "This year", "All time"],
            before: ["Yesterday", "Last week", "Last month", "Last year", "All time"]
        },
        data: ["day", "week", "month", "year", "all"]
    }

    // Content

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const CustomTooltip = ({ active, payload }: { active: any, payload: any }) => {
        if (
            active
            && payload
            && payload.length
        ) return <div className="dynamics-receipts__grpah-balloon">
            <div className="dynamics-receipts__grpah-balloon-row">
                <div className="dynamics-receipts__grpah-balloon-row-left">
                    <span className="dynamics-receipts__grpah-balloon-text">{tabs[lang].current[tab]}</span>
                    <span className="dynamics-receipts__grpah-balloon-date">{payload[0].payload.time}</span>
                </div>
                <div className="dynamics-receipts__grpah-balloon-row-right">
                    <span className="dynamics-receipts__grpah-balloon-price">${payload[0].payload.value}</span>
                </div>
            </div>
        </div>

        return null;
    }

    // Render

    return <ResponsiveContainer
        width="100%"
        height={301}
        style={{ maxWidth: "745px" }}
        className="dynamics-receipts__grpah-svg">
        <AreaChart
            data={data[tabs.data[tab]]}
            margin={{
                top: 0,
                right: 0,
                left: -20,
                bottom: 5
            }}>
            <defs>
                <linearGradient
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                    id="colorUv">
                    <stop
                        offset="5%"
                        stopOpacity={0.8}
                        stopColor="#0079EC50" />
                    <stop
                        offset="95%"
                        stopOpacity={0}
                        stopColor="#0079EC50" />
                </linearGradient>
            </defs>

            <XAxis
                tickSize={20}
                dataKey="time"
                axisLine={false}
                tickLine={false} />

            <Tooltip content={<CustomTooltip active={false} payload={[]} />} />

            <CartesianGrid
                stroke="#111111"
                strokeDasharray="0"
                style={{ marginLeft: "10px" }} />

            <Area
                dataKey="value"
                type="monotone"
                fillOpacity={1}
                stroke="#0079EC"
                fill="url(#colorUv)" />
        </AreaChart>
    </ResponsiveContainer>
}