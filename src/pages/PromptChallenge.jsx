import React, { useState } from 'react';
import { Lightbulb, Trophy } from 'lucide-react';

const PromptChallenge = () => {
    const [submission, setSubmission] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (submission.trim().length > 10) {
            setSubmitted(true);
        }
    }

    return (
        <div className="page-container">
            <div className="hero card">
                <h1 className="hero-title text-gradient">Prompt Challenges</h1>
                <p className="hero-desc">Test your prompt engineering skills with real scenarios.</p>
            </div>

            <div className="content-grid two-cols">
                <section className="card">
                    <h2 className="section-title"><Trophy className="inline-icon" /> Current Challenge</h2>
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <h4 className="font-bold text-lg mb-2 text-primary">The Gravity Triad</h4>
                        <p className="mb-4">Ask an AI to explain <strong>gravity</strong> in 3 different ways within a single prompt:</p>
                        <ol className="list-decimal list-inside space-y-2 ml-2 text-slate-700">
                            <li>As a short story for a 5-year-old.</li>
                            <li>As a text-based diagram/flowchart explanation.</li>
                            <li>Using a real-life example an athlete would understand.</li>
                        </ol>
                    </div>
                </section>

                <section className="card">
                    <h2 className="section-title">Submit Your Prompt</h2>
                    {submitted ? (
                        <div className="example-box good-example text-center py-8">
                            <Trophy size={48} className="mx-auto mb-4 text-yellow-500" />
                            <h3 className="text-xl font-bold mb-2">Challenge Completed!</h3>
                            <p>Excellent work. Your prompt has been submitted for review by your teacher.</p>
                            <button className="btn-secondary mt-4" onClick={() => { setSubmitted(false); setSubmission(''); }}>Try another variation</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="input-group">
                            <textarea
                                className="student-input"
                                placeholder="Write your ultimate prompt here..."
                                value={submission}
                                onChange={(e) => setSubmission(e.target.value)}
                                rows={8}
                                required
                            />
                            <button type="submit" className="btn-primary w-full justify-center">
                                Submit Challenge
                            </button>
                        </form>
                    )}
                </section>
            </div>
        </div>
    );
};

export default PromptChallenge;
