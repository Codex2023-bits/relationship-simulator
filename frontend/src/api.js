const API_URL = "http://localhost:8000";

export const submitQuestionnaire = async (responses) => {
    const res = await fetch(`${API_URL}/submit-questionnaire`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(responses),
    });
    if (!res.ok) throw new Error("Failed to submit questionnaire");
    return res.json();
};

export const simulateInteraction = async (userProfileId, partnerProfileId) => {
    const res = await fetch(`${API_URL}/simulate-interaction`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userProfileId, partnerProfileId }),
    });
    if (!res.ok) throw new Error("Failed to run simulation");
    return res.json();
};

export const getSimulationResult = async (resultId) => {
    const res = await fetch(`${API_URL}/simulation-results/${resultId}`);
    if (!res.ok) throw new Error("Failed to fetch result");
    return res.json();
};
