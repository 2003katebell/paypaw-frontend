// Chart Distribution
// Imports

import {
    Bar,
    XAxis,
    BarChart,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

// Content

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ChartDistribution({ tab, data }: { data: any, tab: number }) {
    const tabs = ["day", "week", "month", "year", "all"];

    return <ResponsiveContainer
        width="100%"
        height={288}
        style={{ maxWidth: "745px" }}
        className="currency-distribution__graph-grid">
        <BarChart
            data={data[tabs[tab]]}
            margin={{
                top: 0,
                left: -10,
                bottom: 5,
                right: -10
            }}>
            <defs>
                <linearGradient
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                    id="colorCurrency">
                    <stop stopColor="#0079ec" offset="0%" />
                    <stop stopColor="#00519e" offset="100%" />
                </linearGradient>
            </defs>

            <XAxis
                tickSize={20}
                dataKey="name"
                axisLine={false}
                tickLine={false} />

            <CartesianGrid
                stroke="#222222"
                strokeDasharray="0"
                style={{ marginLeft: "10px" }} />

            <Bar
                radius={10}
                dataKey="value"
                fill="url(#colorCurrency)" />
        </BarChart>
    </ResponsiveContainer>
}