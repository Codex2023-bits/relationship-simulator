import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Questionnaire from "../components/Questionnaire";
import { submitQuestionnaire } from "../api";

export default function Assessment() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (answers) => {
        setIsSubmitting(true);
        try {
            const dbProfile = await submitQuestionnaire(answers);
            localStorage.setItem("userProfileId", dbProfile.id);
            localStorage.setItem("userProfileData", JSON.stringify(dbProfile));
            navigate("/partner-assessment");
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
                title="Your Behavioral Profile"
                description="Answer these questions about your typical reactions in close relationships."
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
            />
        </div>
    );
}
