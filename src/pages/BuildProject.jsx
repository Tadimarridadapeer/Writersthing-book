import React from 'react';
import { Code, Terminal, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const BuildProject = () => {
    return (
        <div className="page-container">
            <div className="hero card">
                <h1 className="hero-title text-gradient">Build Your AI Project</h1>
                <p className="hero-desc">Your final project! Build a simple web application using AI tools.</p>
            </div>

            <div className="content-grid">
                <section className="card">
                    <h2 className="section-title"><Code className="inline-icon" /> The Assignment</h2>
                    <p className="mb-4">Using what you've learned from <em>PROMPT SMART</em>, your goal is to instruct an AI coding assistant (like Antigravity or ChatGPT) to build a functional web app for you.</p>

                    <h3 className="font-bold text-lg mt-6 mb-3">Project Ideas</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 border rounded-lg">
                            <h4 className="font-bold text-primary flex items-center gap-2"><CheckCircle size={16} /> Study Planner</h4>
                            <p className="text-sm mt-1">A daily schedule app to track assignments and tests.</p>
                        </div>
                        <div className="p-4 bg-slate-50 border rounded-lg">
                            <h4 className="font-bold text-primary flex items-center gap-2"><CheckCircle size={16} /> Quiz Generator</h4>
                            <p className="text-sm mt-1">An app where you input a topic and it creates 5 multiple-choice questions.</p>
                        </div>
                        <div className="p-4 bg-slate-50 border rounded-lg">
                            <h4 className="font-bold text-primary flex items-center gap-2"><CheckCircle size={16} /> Flashcard App</h4>
                            <p className="text-sm mt-1">A tool to flip through terminology and definitions.</p>
                        </div>
                        <div className="p-4 bg-slate-50 border rounded-lg">
                            <h4 className="font-bold text-primary flex items-center gap-2"><CheckCircle size={16} /> Equation Solver UI</h4>
                            <p className="text-sm mt-1">A simple interface where a user enters a math problem to see steps.</p>
                        </div>
                    </div>
                </section>

                <section className="card bg-indigo-50 border-indigo-100">
                    <h2 className="section-title text-indigo-900"><Terminal className="inline-icon" /> The Mega-Prompt Example</h2>
                    <p className="text-indigo-800 mb-4">To build an app, your prompt needs to be extremely detailed. Try starting with something like this:</p>

                    <div className="bg-white p-6 rounded-lg border border-indigo-200 shadow-sm font-mono text-sm leading-relaxed text-slate-800">
                        "Act as an expert React developer. I need you to create a simple student study planner web app. <br /><br />
                        <strong>Features needed:</strong><br />
                        1. A subject list on the left side<br />
                        2. Daily tasks area in the center<br />
                        3. A progress bar showing % of tasks completed<br /><br />
                        <strong>Design:</strong><br />
                        Use a clean UI, making it student-friendly with bright colors (like Teal and Purple). Make the components have rounded corners and subtle shadows.<br /><br />
                        Please provide all the code needed for this single-page application."
                    </div>

                    <div className="mt-6 text-center">
                        <Link to="/playground" className="btn-primary">
                            Draft Your Project Prompt <ArrowRight className="ml-2" size={18} />
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
};

// Add ArrowRight mock to avoid error if missing
function ArrowRight(props) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
    );
}

export default BuildProject;
