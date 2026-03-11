import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import RadarChartComp from "../components/RadarChartComp";
import { simulateInteraction } from "../api";
import { Play } from "lucide-react";

export default function Simulation() {
    const navigate = useNavigate();
    const [userProfile, setUserProfile] = useState(null);
    const [partnerProfile, setPartnerProfile] = useState(null);
    const [isSimulating, setIsSimulating] = useState(false);

    useEffect(() => {
        const uData = localStorage.getItem("userProfileData");
        const pData = localStorage.getItem("partnerProfileData");
        if (uData && pData) {
            setUserProfile(JSON.parse(uData));
            setPartnerProfile(JSON.parse(pData));
        }
    }, []);

    const handleSimulate = async () => {
        setIsSimulating(true);
        try {
            const uId = localStorage.getItem("userProfileId");
            const pId = localStorage.getItem("partnerProfileId");
            if (!uId || !pId) throw new Error("Missing profile IDs");

            const result = await simulateInteraction(parseInt(uId), parseInt(pId));
            localStorage.setItem("simulationResult", JSON.stringify(result));
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            alert("Simulation failed. Make sure backend is running.");
        } finally {
            setIsSimulating(false);
        }
    };

    if (!userProfile || !partnerProfile) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-semibold mb-4 text-slate-700">Profiles not found</h2>
                <button className="text-indigo-600 underline" onClick={() => navigate("/assessment")}>
                    Go back to assessment
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto w-full space-y-8 animate-fade-in-up">
            <div className="text-center space-y-4">
                <h2 className="text-4xl font-extrabold text-slate-800">Behavioral Profiles</h2>
                <p className="text-slate-600">
                    This chart visualizes the behavioral tendencies based on the questionnaire.
                    A value of 1.0 represents the highest likelihood of that specific response.
                </p>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex justify-center">
                <RadarChartComp userProfile={userProfile} partnerProfile={partnerProfile} />
            </div>

            <div className="flex justify-center pt-8">
                <button
                    onClick={handleSimulate}
                    disabled={isSimulating}
                    className="flex items-center px-10 py-5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-indigo-500/40 hover:scale-105 transition-all disabled:opacity-75 disabled:scale-100"
                >
                    {isSimulating ? (
                        <span className="animate-pulse flex items-center">
                            Running 100 Iterations...
                        </span>
                    ) : (
                        <>
                            <Play className="fill-current w-6 h-6 mr-3" />
                            Run Game Theory Simulation
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
