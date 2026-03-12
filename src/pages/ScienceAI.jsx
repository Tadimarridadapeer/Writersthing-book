import React from 'react';
import { FlaskConical } from 'lucide-react';

const ScienceAIPractice = () => {
    return (
        <div className="page-container">
            <div className="hero card">
                <h1 className="hero-title text-gradient">Science AI Practice</h1>
                <p className="hero-desc">Discover how to explore complex science topics by guiding the AI correctly.</p>
            </div>

            <div className="content-grid two-cols">
                <section className="card">
                    <h2 className="section-title"><FlaskConical className="inline-icon" /> Topic: The Water Cycle</h2>

                    <p className="mb-4">Science involves complex processes. If you just ask "What is the water cycle?", you might get a college-level essay that's hard to read.</p>

                    <div className="example-box good-example mt-4">
                        <h4>Good Prompt Example</h4>
                        <p className="example-text">"Explain the water cycle in simple language for a 10th grade student. Provide a step-by-step explanation starting from evaporation, and use bullet points."</p>
                        <p className="example-reason">This gives clear bounds to the AI regarding grade level, starting point, and output format.</p>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default ScienceAIPractice;
