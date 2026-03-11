import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from "recharts";

const COLORS = {
    cooperationProbability: "#10b981", // Emerald
    repairProbability: "#3b82f6",      // Blue
    escalationProbability: "#ef4444",  // Red
    withdrawalProbability: "#f59e0b",  // Amber
    exploitationProbability: "#8b5cf6" // Violet
};

const LABELS = {
    cooperationProbability: "Stable Cooperation",
    repairProbability: "Repair Loop",
    escalationProbability: "Escalation Loop",
    withdrawalProbability: "Withdrawal Pattern",
    exploitationProbability: "Exploitation Risk"
};

export default function ProbabilityBarChart({ results }) {
    if (!results) return null;

    const data = Object.keys(LABELS).map((key) => ({
        name: LABELS[key],
        probability: (results[key] || 0) * 100,
        fill: COLORS[key]
    }));

    // Sort by highest probability
    data.sort((a, b) => b.probability - a.probability);

    return (
        <ResponsiveContainer width="100%" height={350}>
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" domain={[0, 100]} tickFormatter={(val) => `${val}%`} />
                <YAxis dataKey="name" type="category" width={150} tick={{ fill: '#475569', fontSize: 13 }} />
                <Tooltip formatter={(value) => value.toFixed(1) + "%"} cursor={{ fill: '#f1f5f9' }} />
                <Bar dataKey="probability" radius={[0, 8, 8, 0]} barSize={32}>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}
