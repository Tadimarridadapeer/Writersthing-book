import React from 'react';
import { PenTool, CheckCircle, AlertCircle } from 'lucide-react';

const HomeworkAI = () => {
    return (
        <div className="page-container">
            <div className="hero card">
                <h1 className="hero-title text-gradient">Homework Helper</h1>
                <p className="hero-desc">How to ask AI for help instead of cheating.</p>
            </div>

            <div className="content-grid">
                <section className="card">
                    <h2 className="section-title"><PenTool className="inline-icon" /> AI as a Tutor, Not a Shortcut</h2>
                    <p className="mb-4">
                        If you just copy the AI's answer, you won't pass your exams because you haven't learned the material.
                        Use AI like a personal tutor who helps you understand <em>how</em> to get the answer.
                    </p>

                    <div className="example-box bad-example mt-4">
                        <div className="example-header">
                            <AlertCircle size={20} className="error-icon" />
                            <h4>Cheating Prompt</h4>
                        </div>
                        <p className="example-text">"Write an essay about the causes of the American Revolution."</p>
                        <p className="example-reason">This is academic dishonesty. It prevents you from developing critical thinking and writing skills.</p>
                    </div>

                    <div className="example-box good-example mt-4">
                        <div className="example-header">
                            <CheckCircle size={20} className="success-icon" />
                            <h4>Tutor Prompt</h4>
                        </div>
                        <p className="example-text">"I am writing a 5-paragraph essay on the causes of the American Revolution. Can you help me brainstorm 3 strong arguments and create an outline? Do not write the essay for me."</p>
                        <p className="example-reason">This guides the AI to help you structure your own thoughts, ensuring the final work is truly yours.</p>
                    </div>
                </section>

                <section className="card bg-indigo-50 border border-indigo-100">
                    <h3 className="section-title text-indigo-800">The "Help Me Understand" Rule</h3>
                    <p className="mt-2 text-indigo-900">Whenever you're stuck on homework, start your prompt with: <strong>"Help me understand how to solve this [subject] problem step-by-step instead of just giving the final answer."</strong></p>
                </section>
            </div>
        </div>
    );
};

export default HomeworkAI;
