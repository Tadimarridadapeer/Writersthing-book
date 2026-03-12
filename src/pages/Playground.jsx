import React, { useState, useEffect } from 'react';
import { Bot, CheckCircle, AlertCircle, RefreshCw, Trophy, Flame, Target } from 'lucide-react';
import { gameScenarios } from '../data/gameScenarios';
import '../styles/Playground.css';

const Playground = () => {
    const [currentScenario, setCurrentScenario] = useState(null);
    const [options, setOptions] = useState([]);
    const [selectedOption, setSelectedOption] = useState(null);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [highestStreak, setHighestStreak] = useState(0);

    useEffect(() => {
        loadNewScenario();
    }, []);

    const loadNewScenario = () => {
        setSelectedOption(null);
        const randomTask = gameScenarios[Math.floor(Math.random() * gameScenarios.length)];
        setCurrentScenario(randomTask);
        const shuffledOptions = [...randomTask.options].sort(() => Math.random() - 0.5);
        setOptions(shuffledOptions);
    };

    const handleSelectOption = (option) => {
        if (selectedOption) return;
        setSelectedOption(option);

        if (option.isCorrect) {
            setScore(prev => prev + 100);
            setStreak(prev => {
                const newStreak = prev + 1;
                if (newStreak > highestStreak) setHighestStreak(newStreak);
                return newStreak;
            });
        } else {
            setStreak(0);
        }
    };

    if (!currentScenario) {
        return (
            <div style={{ padding: '4rem', textAlign: 'center', color: '#64748b' }}>
                <RefreshCw size={28} style={{ display: 'inline-block', animation: 'spin 1s linear infinite', marginRight: '0.5rem' }} />
                Loading Game...
            </div>
        );
    }

    const getOptionClass = (option) => {
        if (!selectedOption) return 'pm-option';
        if (option.isCorrect) return 'pm-option correct';
        if (selectedOption?.id === option.id && !option.isCorrect) return 'pm-option wrong-selected';
        return 'pm-option faded';
    };

    return (
        <div className="playground-container">

            {/* Header / Stats */}
            <div className="pm-header">
                <div>
                    <h1 className="pm-title">
                        <Bot size={28} /> Prompt Master
                    </h1>
                    <p className="pm-subtitle">Read the scenario and choose the perfect prompt!</p>
                </div>
                <div className="pm-stats">
                    <div className="pm-stat">
                        <div className="pm-stat-label">
                            <Trophy size={14} /> Score
                        </div>
                        <div className="pm-stat-value">{score}</div>
                    </div>
                    <div className="pm-stat-divider"></div>
                    <div className="pm-stat">
                        <div className="pm-stat-label">
                            <Flame size={14} className={streak > 2 ? 'on-fire' : ''} /> Streak
                        </div>
                        <div className={`pm-stat-value ${streak > 2 ? 'on-fire' : ''}`}>{streak}</div>
                    </div>
                </div>
            </div>

            {/* Game Card */}
            <div className="pm-card">

                {/* Scenario Banner */}
                <div className="pm-scenario-banner">
                    <div className="pm-scenario-bg-icon">
                        <Target size={140} />
                    </div>
                    <span className="pm-scenario-badge">Scenario</span>
                    <p className="pm-scenario-text">{currentScenario.scenario}</p>
                </div>

                {/* Options */}
                <div className="pm-options-area">
                    <p className="pm-options-question">Which prompt is the best choice?</p>
                    <div className="pm-options-list">
                        {options.map((option, idx) => (
                            <button
                                key={option.id}
                                onClick={() => handleSelectOption(option)}
                                disabled={!!selectedOption}
                                className={getOptionClass(option)}
                            >
                                <div className="pm-option-badge">
                                    {String.fromCharCode(65 + idx)}
                                </div>
                                <p className="pm-option-text">{option.text}</p>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Feedback Panel — slides in after selection */}
                {selectedOption && (
                    <div className={`pm-feedback ${selectedOption.isCorrect ? 'correct-bg' : 'wrong-bg'}`}>
                        <div className="pm-feedback-icon">
                            {selectedOption.isCorrect
                                ? <CheckCircle size={36} color="#16a34a" />
                                : <AlertCircle size={36} color="#dc2626" />
                            }
                        </div>
                        <div>
                            <h3 className="pm-feedback-label">
                                {selectedOption.isCorrect ? '🎉 Correct!' : '❌ Not Quite!'}
                            </h3>
                            <p className="pm-feedback-text">{selectedOption.feedback}</p>
                            <button
                                onClick={loadNewScenario}
                                className={`pm-next-btn ${selectedOption.isCorrect ? 'next-green' : 'next-dark'}`}
                            >
                                Next Scenario <RefreshCw size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Playground;
