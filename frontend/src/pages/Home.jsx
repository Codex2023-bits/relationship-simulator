import { Link } from "react-router-dom";
import { Activity, Brain, Users, ArrowRight } from "lucide-react";

export default function Home() {
    return (
        <div className="flex flex-col items-center max-w-4xl mx-auto space-y-12 py-12">
            <div className="text-center space-y-6 animate-fade-in-up">
                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900">
                    Understand Your <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">
                        Relationship Dynamics
                    </span>
                </h1>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    A behavioral modeling simulation tool inspired by Game Theory to explore interpersonal patterns and discover interaction loops.
                </p>
                <div className="flex justify-center pt-4">
                    <Link
                        to="/assessment"
                        className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white transition-all duration-200 bg-indigo-600 border border-transparent rounded-full overflow-hidden hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600"
                    >
                        <span>Start Simulation</span>
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8 w-full pt-12 border-t border-slate-200">
                <FeatureCard
                    icon={<Brain className="w-8 h-8 text-indigo-500" />}
                    title="Behavioral Profiling"
                    description="Take a customized assessment to establish your interaction tendencies and baseline behavioral parameters."
                />
                <FeatureCard
                    icon={<Activity className="w-8 h-8 text-violet-500" />}
                    title="Game Theory Simulation"
                    description="We run 100 probabilistic iterations to model long-term interaction patterns with your partner."
                />
                <FeatureCard
                    icon={<Users className="w-8 h-8 text-fuchsia-500" />}
                    title="Loop Detection"
                    description="Identify common pitfalls like escalation or withdrawal loops before they become destructive patterns."
                />
            </div>

            <div className="bg-slate-100 p-6 rounded-2xl w-full border border-slate-200 text-sm text-slate-500 text-center">
                Note: This tool uses probabilistic behavioral models and is not intended as deterministic relationship or psychological advice.
            </div>
        </div>
    );
}

function FeatureCard({ icon, title, description }) {
    return (
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow flex flex-col items-start space-y-4">
            <div className="p-3 bg-slate-50 rounded-xl">
                {icon}
            </div>
            <h3 className="text-xl font-semibold text-slate-800">{title}</h3>
            <p className="text-slate-600 leading-relaxed">{description}</p>
        </div>
    );
}
