import React, { useState, useEffect } from 'react';
import { Lightbulb, Trophy, ArrowRight } from 'lucide-react';
import { promptExamples } from '../data/promptExamples';

const PromptChallenge = () => {
    const [submission, setSubmission] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [scenario, setScenario] = useState(null);

    const loadRandom = () => {
        const random = promptExamples[Math.floor(Math.random() * promptExamples.length)];
        setScenario(random);
        setSubmitted(false);
        setSubmission('');
    };

    useEffect(() => {
        loadRandom();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (submission.trim().length > 10) {
            setSubmitted(true);
        }
    }

    if (!scenario) return null;

    return (
        <div className="page-container">
            <div className="hero card mb-8">
                <h1 className="hero-title text-gradient">Prompt Challenges</h1>
                <p className="hero-desc">Test your prompt engineering skills with real scenarios.</p>
            </div>

            <div className="content-grid two-cols">
                <section className="card">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="section-title mb-0"><Trophy className="inline-icon" /> Current Challenge</h2>
                        <button onClick={loadRandom} className="text-primary text-sm font-semibold flex items-center gap-1 hover:underline">
                            Switch Challenge
                        </button>
                    </div>
                    
                    <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                        <h4 className="font-bold text-lg mb-2 text-primary">Topic: {scenario.topic}</h4>
                        <p className="mb-4 text-slate-700 leading-relaxed">
                            Improve this weak prompt: 
                            <br />
                            <span className="italic text-slate-500">"{scenario.bad}"</span>
                            <br /><br />
                            <strong>Goal:</strong> Rewrite it to be a "Strong Prompt" that includes clear subject, audience level, and format.
                        </p>
                        
                        <div className="mt-6 pt-4 border-t border-slate-200">
                             <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">Hints:</h4>
                             <p className="text-sm text-slate-600 italic">"Think about the format (bullet points, table) and the audience (9th grader, beginner)."</p>
                        </div>
                    </div>
                </section>

                <section className="card">
                    <h2 className="section-title">Submit Your Prompt</h2>
                    {submitted ? (
                        <div className="example-box good-example text-center py-8">
                            <Trophy size={48} className="mx-auto mb-4 text-yellow-500" />
                            <h3 className="text-xl font-bold mb-2">Challenge Completed!</h3>
                            <p>Excellent work. Your prompt has been submitted for review.</p>
                            
                            <div className="mt-6 p-4 bg-white rounded-lg border border-slate-100 text-left">
                                <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Experts say:</h4>
                                <p className="text-sm text-slate-600 italic">"{scenario.goodReason}"</p>
                            </div>

                            <button className="next-challenge-btn mt-8" onClick={loadRandom}>
                                Try Another Challenge <ArrowRight size={18} />
                            </button>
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
                                style={{ minHeight: '200px', fontSize: '1rem' }}
                            />
                            <button type="submit" className="next-challenge-btn w-full mt-4">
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
