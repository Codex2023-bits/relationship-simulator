import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
    Legend,
    Tooltip
} from "recharts";

export default function RadarChartComp({ userProfile, partnerProfile }) {
    const data = [
        {
            subject: "Cooperation",
            User: userProfile?.cooperation || 0,
            Partner: partnerProfile?.cooperation || 0,
            fullMark: 1,
        },
        {
            subject: "Forgiveness",
            User: userProfile?.forgiveness || 0,
            Partner: partnerProfile?.forgiveness || 0,
            fullMark: 1,
        },
        {
            subject: "Retaliation",
            User: userProfile?.retaliation || 0,
            Partner: partnerProfile?.retaliation || 0,
            fullMark: 1,
        },
        {
            subject: "Withdrawal",
            User: userProfile?.withdrawal || 0,
            Partner: partnerProfile?.withdrawal || 0,
            fullMark: 1,
        },
        {
            subject: "Repair Initiation",
            User: userProfile?.repairInitiation || 0,
            Partner: partnerProfile?.repairInitiation || 0,
            fullMark: 1,
        },
    ];

    return (
        <ResponsiveContainer width="100%" height={400}>
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={30} domain={[0, 1]} tick={false} />
                <Radar
                    name="You"
                    dataKey="User"
                    stroke="#4f46e5"
                    fill="#4f46e5"
                    fillOpacity={0.6}
                />
                <Radar
                    name="Partner"
                    dataKey="Partner"
                    stroke="#e11d48"
                    fill="#e11d48"
                    fillOpacity={0.4}
                />
                <Tooltip formatter={(value) => (value * 100).toFixed(0) + "%"} />
                <Legend />
            </RadarChart>
        </ResponsiveContainer>
    );
}
