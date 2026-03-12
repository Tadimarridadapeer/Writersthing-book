import React, { useState, useEffect } from 'react';
import { Lightbulb, AlertCircle, CheckCircle, RefreshCw, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getRandomExamples } from '../data/promptExamples';

const LearnPrompting = () => {
    const [studentPrompt, setStudentPrompt] = useState('');
    const [currentExample, setCurrentExample] = useState(null);
    const [isAnimating, setIsAnimating] = useState(false);

    const loadNewExample = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentExample(getRandomExamples(1)[0]);
            setIsAnimating(false);
        }, 300); // Small delay for animation
    };

    useEffect(() => {
        loadNewExample();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="page-container">
            <div className="hero card">
                <h1 className="hero-title text-gradient">Master the Art of Prompting</h1>
                <p className="hero-desc">Learn how to communicate effectively with AI to get exactly what you need.</p>
            </div>

            <div className="content-grid two-cols">
                <section className="card formula-card">
                    <h2 className="section-title"><Lightbulb className="inline-icon" /> The Prompt Formula</h2>
                    <div className="formula-steps">
                        <div className="formula-step">
                            <span className="step-badge">1</span>
                            <div>
                                <h4>Context</h4>
                                <p>Who are you and what is the situation?</p>
                            </div>
                        </div>
                        <div className="formula-step">
                            <span className="step-badge">2</span>
                            <div>
                                <h4>Task</h4>
                                <p>What exactly do you want the AI to do?</p>
                            </div>
                        </div>
                        <div className="formula-step">
                            <span className="step-badge">3</span>
                            <div>
                                <h4>Output Format</h4>
                                <p>How should the answer look? (List, table, paragraph)</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="card examples-card flex flex-col">
                    <div className="flex justify-between items-center mb-4 border-b pb-2">
                        <h2 className="section-title mb-0 flex items-center gap-2">
                            <BookOpen className="text-indigo-600" size={24} />
                            Prompt Database
                        </h2>
                        <button
                            onClick={loadNewExample}
                            className="flex items-center gap-2 text-sm bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors font-medium"
                        >
                            <RefreshCw size={16} className={isAnimating ? "animate-spin" : ""} />
                            Swap Example
                        </button>
                    </div>

                    {currentExample && (
                        <div className={`transition-opacity duration-300 flex-grow flex flex-col gap-4 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
                            <div className="bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded w-fit mb-2">
                                Topic: {currentExample.topic}
                            </div>

                            <div className="example-box bad-example">
                                <div className="example-header">
                                    <AlertCircle size={20} className="error-icon" />
                                    <h4>Bad Prompt</h4>
                                </div>
                                <p className="example-text">"{currentExample.bad}"</p>
                                <p className="example-reason">{currentExample.badReason}</p>
                            </div>

                            <div className="example-box good-example">
                                <div className="example-header">
                                    <CheckCircle size={20} className="success-icon" />
                                    <h4>Good Prompt</h4>
                                </div>
                                <p className="example-text">"{currentExample.good}"</p>
                                <p className="example-reason text-emerald-800 font-medium bg-emerald-100/50 p-2 rounded mt-2 border border-emerald-100">{currentExample.goodReason}</p>
                            </div>
                        </div>
                    )}
                </section>
            </div>



        </div>
    );
};

export default LearnPrompting;
