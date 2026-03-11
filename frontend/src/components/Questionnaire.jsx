import { useState } from "react";
import { questions } from "../data/questions";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Questionnaire({ title, description, onSubmit, isSubmitting }) {
    const [answers, setAnswers] = useState({});

    const handleSelect = (qId, value) => {
        setAnswers({ ...answers, [qId]: value });
    };

    const isComplete = questions.every((q) => answers[q.id] !== undefined);

    return (
        <div className="max-w-3xl mx-auto py-8">
            <div className="mb-10 text-center animate-fade-in-up">
                <h2 className="text-3xl font-bold text-slate-800 mb-3">{title}</h2>
                <p className="text-slate-500">{description}</p>
            </div>

            <div className="space-y-8">
                {questions.map((q, index) => (
                    <div key={q.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
                        <h3 className="font-medium text-lg text-slate-800 mb-4">
                            <span className="text-indigo-500 font-bold mr-2">Q{index + 1}.</span>
                            {q.text}
                        </h3>

                        {q.type === "choice" ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {q.options.map((opt) => (
                                    <button
                                        key={opt.value}
                                        onClick={() => handleSelect(q.id, opt.value)}
                                        className={`p-4 rounded-xl border text-left transition-all ${answers[q.id] === opt.value
                                            ? "border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm"
                                            : "border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-600"
                                            }`}
                                    >
                                        <span className="font-semibold mr-2">{opt.value}.</span>
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="flex justify-between items-center px-4 md:px-12 py-4 bg-slate-50 rounded-xl">
                                <span className="text-sm font-medium text-slate-500">Very Unlikely / Rarely</span>
                                <div className="flex space-x-2 md:space-x-4">
                                    {[1, 2, 3, 4, 5].map((val) => (
                                        <button
                                            key={val}
                                            onClick={() => handleSelect(q.id, val)}
                                            className={`w-10 h-10 md:w-12 md:h-12 rounded-full font-bold flex items-center justify-center transition-all ${answers[q.id] === val
                                                ? "bg-indigo-600 text-white shadow-md scale-110"
                                                : "bg-white text-slate-600 border-2 border-slate-200 hover:border-indigo-400"
                                                }`}
                                        >
                                            {val}
                                        </button>
                                    ))}
                                </div>
                                <span className="text-sm font-medium text-slate-500">Very Likely / Always</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-12 flex justify-center sticky bottom-8">
                <button
                    disabled={!isComplete || isSubmitting}
                    onClick={() => onSubmit(answers)}
                    className={`flex items-center px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg ${isComplete
                        ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-500/30"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                        }`}
                >
                    {isSubmitting ? (
                        <span className="animate-pulse">Processing...</span>
                    ) : (
                        <>
                            {isComplete ? <CheckCircle2 className="w-5 h-5 mr-2" /> : null}
                            <span>{isComplete ? "Submit Assessment" : "Complete all questions to continue"}</span>
                            {isComplete && <ArrowRight className="w-5 h-5 ml-2" />}
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
