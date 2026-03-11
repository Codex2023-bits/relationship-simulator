import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Questionnaire from "../components/Questionnaire";
import { submitQuestionnaire } from "../api";

export default function PartnerAssessment() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (answers) => {
        setIsSubmitting(true);
        try {
            const dbProfile = await submitQuestionnaire(answers);
            localStorage.setItem("partnerProfileId", dbProfile.id);
            localStorage.setItem("partnerProfileData", JSON.stringify(dbProfile));
            navigate("/simulation");
        } catch (err) {
            console.error(err);
            alert("Failed to save assessment. Make sure backend is running.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full">
            <Questionnaire
                title="Partner's Behavioral Profile"
                description="Estimate how your partner would typical react to these same situations."
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
