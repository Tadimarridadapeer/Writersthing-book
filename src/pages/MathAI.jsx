import React from 'react';
import { Calculator } from 'lucide-react';

const MathAIPractice = () => {
    return (
        <div className="page-container">
            <div className="hero card">
                <h1 className="hero-title text-gradient">Mathematics AI Practice</h1>
                <p className="hero-desc">Learn how to ask AI math questions the right way without just copying answers.</p>
            </div>

            <div className="content-grid">
                <section className="card">
                    <h2 className="section-title"><Calculator className="inline-icon" /> Scenario: Solving an Equation</h2>

                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-6">
                        <h4 className="font-bold mb-2">The Question:</h4>
                        <p className="text-xl font-mono bg-white p-3 rounded text-center shadow-sm">Solve 2x + 5 = 15</p>
                    </div>

                    <div className="example-box bad-example">
                        <h4>Bad Prompt</h4>
                        <p className="example-text">"What is the answer to 2x + 5 = 15?"</p>
                        <p className="example-reason">This just gives you the final answer. You won't learn how to solve it yourself for the test!</p>
                    </div>

                    <div className="example-box good-example mt-4">
                        <h4>Good Prompt Example</h4>
                        <p className="example-text">"Act as a math teacher and explain step-by-step how to solve the equation 2x + 5 = 15 for a 9th grade student. Do not just give me the final answer."</p>
                        <p className="example-reason">This tells the AI to behave like a teacher and guide you through the process, which actually helps you learn.</p>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default MathAIPractice;
