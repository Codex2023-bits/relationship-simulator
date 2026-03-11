import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProbabilityBarChart from "../components/ProbabilityBarChart";
import RadarChartComp from "../components/RadarChartComp";
import { AlertCircle, History, RotateCcw } from "lucide-react";

export default function Dashboard() {
    const navigate = useNavigate();
    const [results, setResults] = useState(null);
    const [uProfile, setUProfile] = useState(null);
    const [pProfile, setPProfile] = useState(null);

    useEffect(() => {
        const resString = localStorage.getItem("simulationResult");
        const uStr = localStorage.getItem("userProfileData");
        const pStr = localStorage.getItem("partnerProfileData");

        if (resString && uStr && pStr) {
            setResults(JSON.parse(resString));
            setUProfile(JSON.parse(uStr));
            setPProfile(JSON.parse(pStr));
        }
    }, []);

    if (!results) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold mb-4 text-slate-700">No Simulation Data</h2>
                <button onClick={() => navigate("/")} className="text-indigo-600 underline">Return Home</button>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto w-full space-y-12 animate-fade-in-up">
            <div className="text-center">
                <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight">Simulation Results</h2>
                <p className="text-slate-500 mt-2 text-lg">Analysis of 100 probabilistic interactions.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col pt-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">Outcome Probabilities</h3>
                    <div className="flex-grow flex items-center">
                        <ProbabilityBarChart results={results} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col pt-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">Behavioral Profiles</h3>
                    <div className="flex-grow flex items-center h-64 md:h-auto">
                        <RadarChartComp userProfile={uProfile} partnerProfile={pProfile} />
                    </div>
                </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
                <h3 className="text-2xl font-bold text-slate-800 flex items-center">
                    <History className="w-6 h-6 mr-3 text-indigo-500" />
                    Pattern Insights
                </h3>

                <div className="space-y-4 text-slate-700 leading-relaxed text-lg">
                    <p>
                        Based on the iterated simulation, our model predicts the following dynamic:
                    </p>

                    <InsightBlock
                        condition={results.cooperationProbability > 0.3}
                        title="Stable Cooperation"
                        text="High probability of stable cooperation indicates that both profiles exhibit strong reciprocity and forgiveness, allowing for quick recovery and sustained positive interactions."
                        color="emerald"
                    />

                    <InsightBlock
                        condition={results.escalationProbability > 0.15}
                        title="Escalation Risk Detected"
                        text="There is a notable risk of conflict escalation. When an aggressive action occurs, high retaliation scores cause a defensive/attack loop that is difficult to break without intervention."
                        color="red"
                    />

                    <InsightBlock
                        condition={results.withdrawalProbability > 0.15}
                        title="Withdrawal Pattern"
                        text="A high withdrawal probability suggests that conflict is often avoided or abandoned rather than resolved, which can lead to unresolved tensions accumulating over time."
                        color="amber"
                    />

                    <InsightBlock
                        condition={results.exploitationProbability > 0.15}
                        title="Exploitation Risk"
                        text="The simulation detected an imbalance. One profile continuously supports and forgives, while the other repeatedly attacks or defends, indicating a potential emotional imbalance."
                        color="violet"
                    />

                    {!(results.cooperationProbability > 0.3 || results.escalationProbability > 0.15 || results.withdrawalProbability > 0.15 || results.exploitationProbability > 0.15) && (
                        <InsightBlock
                            condition={true}
                            title="Variable Dynamics"
                            text="The simulation did not detect strong recurring loops. The interactions were highly variable, suggesting a balanced or unpredictable interaction style without heavy reliance on specific negative or positive patterns."
                            color="emerald"
                        />
                    )}
                </div>

                <div className="mt-8 p-6 bg-blue-50 text-blue-800 rounded-2xl flex items-start">
                    <AlertCircle className="w-6 h-6 mr-3 flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">
                        <strong>Remember neutral interpretation:</strong> Your profile shows tendencies that the model has simulated in isolation. High scores in specific loops do not guarantee failure, but highlight structural behavioral patterns that might require conscious attention or communication.
                    </p>
                </div>
            </div>

            <div className="flex justify-center pt-8 pb-12">
                <Link
                    to="/"
                    className="flex items-center text-slate-500 hover:text-slate-800 font-semibold transition-colors"
                >
                    <RotateCcw className="w-5 h-5 mr-2" />
                    Start New Assessment
                </Link>
            </div>
        </div>
    );
}

function InsightBlock({ condition, title, text, color }) {
    if (!condition) return null;

    const bgColors = {
        emerald: "bg-emerald-50 border-emerald-100 text-emerald-900",
        red: "bg-red-50 border-red-100 text-red-900",
        amber: "bg-amber-50 border-amber-100 text-amber-900",
        violet: "bg-violet-50 border-violet-100 text-violet-900",
    };

    const titleColors = {
        emerald: "text-emerald-700",
        red: "text-red-700",
        amber: "text-amber-700",
        violet: "text-violet-700",
    };

    return (
        <div className={`p-5 rounded-2xl border ${bgColors[color]}`}>
            <h4 className={`font-bold mb-1 ${titleColors[color]}`}>{title}</h4>
            <p className="text-sm opacity-90">{text}</p>
        </div>
    );
}
