// Chart Transactions
// Imports

import {
    Pie,
    Cell,
    PieChart,
    ResponsiveContainer
} from "recharts";

// Content

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ChartTransactions({ data, value }: { data: any, value: string }) {
    const newData = [
        { name: "Tokens", value: data[value].tokens },
        { name: "Stablecoins", value: data[value].stablecoins }
    ];

    return <ResponsiveContainer
        width="100%"
        height={305}
        style={{ maxWidth: "305px" }}
        className="transactions__graph-svg">
        <PieChart>
            <Pie
                cx="50%"
                cy="50%"
                data={newData}
                dataKey="value"
                innerRadius="80%"
                outerRadius="100%">

                <defs>
                    <radialGradient id="tokensGradient">
                        <stop offset="0%" stopColor="#AED8FF" />
                        <stop offset="100%" stopColor="#0079EC" />
                    </radialGradient>
                    <radialGradient id="stablecoinsGradient">
                        <stop offset="0%" stopColor="#3C99F3" />
                        <stop offset="100%" stopColor="#00519E" />
                    </radialGradient>
                </defs>

                {newData.map((entry: { name: string, value: number }, index: number) => <Cell
                    stroke="none"
                    key={`cell-${entry.name}`}
                    fill={index == 0 ? "url(#tokensGradient)" : "url(#stablecoinsGradient)"} />)}
            </Pie>
        </PieChart>
    </ResponsiveContainer>
}