import React, { useState, useEffect } from 'react';
import { Target, CheckCircle, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';
import { gameScenarios } from '../../data/gameScenarios';
import { promptExamples } from '../../data/promptExamples';

const GameScenario = ({ onComplete }) => {
    const [scenario, setScenario] = useState(null);
    const [selected, setSelected] = useState(null);

    const loadRandom = () => {
        // 30% chance to show an original scenario, 70% chance to generate from the 1500+ examples
        if (Math.random() < 0.3) {
            setScenario(gameScenarios[Math.floor(Math.random() * gameScenarios.length)]);
        } else {
            const randomEx = promptExamples[Math.floor(Math.random() * promptExamples.length)];
            setScenario({
                scenario: `Write a prompt for ${randomEx.topic} that is clear and effective.`,
                options: [
                    { id: 'opt-bad', text: randomEx.bad, isCorrect: false, feedback: randomEx.badReason },
                    { id: 'opt-good', text: randomEx.good, isCorrect: true, feedback: randomEx.goodReason }
                ].sort(() => Math.random() - 0.5) // Shuffle Options
            });
        }
        setSelected(null);
    };

    useEffect(() => {
        loadRandom();
    }, []);

    const handleSelect = (option) => {
        if (selected) return;
        setSelected(option);
    };

    const handleNext = () => {
        onComplete(selected?.isCorrect ? 10 : 0);
        loadRandom();
    };

    if (!scenario) return null;

    return (
        <div className="game-card scenario-mode">
            <h3>Scenario Master (Legacy + Unlimited)</h3>
            <div className="pm-scenario-banner">
                <Target size={40} className="icon-bg" />
                <p>{scenario.scenario}</p>
            </div>

            <div className="options-grid">
                {scenario.options.map(opt => (
                    <button 
                        key={opt.id} 
                        onClick={() => handleSelect(opt)}
                        disabled={!!selected}
                        className={`option-btn ${selected?.id === opt.id ? (opt.isCorrect ? 'correct' : 'wrong') : ''} ${selected && opt.isCorrect ? 'correct-highlight' : ''}`}
                    >
                        {opt.text}
                    </button>
                ))}
            </div>

            {selected && (
                <div className={`explanation-box ${selected.isCorrect ? 'correct' : 'wrong'}`}>
                    <div className="status">
                        {selected.isCorrect ? <CheckCircle /> : <AlertCircle />}
                        <span>{selected.isCorrect ? 'Correct!' : 'Not Quite!'}</span>
                    </div>
                    <p>{selected.feedback || (selected.isCorrect ? "Great choice! This prompt is the most effective." : "This prompt could be improved!")}</p>
                    
                    <button onClick={handleNext} className="next-btn">
                        Next Scenario <ArrowRight size={18} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default GameScenario;
