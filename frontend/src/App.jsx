import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Assessment from "./pages/Assessment";
import PartnerAssessment from "./pages/PartnerAssessment";
import Simulation from "./pages/Simulation";
import Dashboard from "./pages/Dashboard";
import "./index.css";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans w-full flex flex-col items-center">
        <header className="w-full bg-white shadow-sm py-4 px-6 md:px-12 flex justify-between items-center z-10">
          <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
            Relationship Simulator
          </h1>
        </header>
        <main className="w-full flex-grow flex flex-col p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/partner-assessment" element={<PartnerAssessment />} />
            <Route path="/simulation" element={<Simulation />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
