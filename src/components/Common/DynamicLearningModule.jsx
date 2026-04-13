import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { promptExamples } from '../../data/promptExamples';

const DynamicLearningModule = ({ category, icon }) => {
    const [scenario, setScenario] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadRandom = () => {
        setLoading(true);
        // Filter based on subject category tags (Science, Physics, etc.)
        const filtered = promptExamples.filter(ex => 
            ex.topic.toLowerCase().includes(category.toLowerCase()) || 
            category.toLowerCase().includes(ex.topic.toLowerCase())
        );

        const pool = filtered.length > 0 ? filtered : promptExamples;
        const random = pool[Math.floor(Math.random() * pool.length)];
        
        // Short delay for visual polish (fake "thinking" look)
        setTimeout(() => {
            setScenario(random);
            setLoading(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 300);
    };

    useEffect(() => {
        loadRandom();
    }, [category]);

    if (!scenario) return <div className="loading-state">Loading unlimited challenges...</div>;

    return (
        <div className={`dynamic-module ${loading ? 'opacity-50' : ''}`}>
            <section className="card challenge-card">
                <h2 className="section-title">
                    {icon && <span className="inline-icon">{icon}</span>}
                    Scenario: {scenario.topic}
                </h2>

                <div className="scenario-context-box mb-8">
                    <h4 className="context-label">The Context:</h4>
                    <p className="context-text">
                        Improve your prompting about "{scenario.topic}". Look at the examples below.
                    </p>
                </div>

                <div className="example-grid">
                    <div className="example-box bad-example">
                        <div className="example-header">
                            <AlertCircle size={20} className="error-icon" />
                            <h4>Weak Prompt</h4>
                        </div>
                        <p className="example-text">"{scenario.bad}"</p>
                        <p className="example-reason">{scenario.badReason}</p>
                    </div>

                    <div className="example-box good-example mt-6">
                        <div className="example-header">
                            <CheckCircle size={20} className="success-icon" />
                            <h4>Strong Prompt Example</h4>
                        </div>
                        <p className="example-text">"{scenario.good}"</p>
                        <p className="example-reason">{scenario.goodReason}</p>
                    </div>
                </div>

                <div className="controls mt-10">
                    <button onClick={loadRandom} className="btn-primary btn-glow w-full py-4 text-lg">
                        <span>Next Challenge</span>
                        <ArrowRight size={20} />
                    </button>
                </div>
            </section>
        </div>
    );
};

export default DynamicLearningModule;
