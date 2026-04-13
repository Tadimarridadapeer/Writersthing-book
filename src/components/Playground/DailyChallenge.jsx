import React, { useState, useEffect } from 'react';
import { Trophy, CheckCircle, ArrowRight, Zap, PlaySquare } from 'lucide-react';
import GameRating from './GameRating';
import GameFix from './GameFix';
import { promptExamples } from '../../data/promptExamples';

const DailyChallenge = ({ isDone, onComplete }) => {
    const [step, setStep] = useState(1); // 1: Intro, 2: Rate, 3: Fix, 4: Done

    const handleStepCompete = () => {
        if (step === 2) setStep(3);
        else if (step === 3) {
            setStep(4);
            onComplete(20); // Bonus 20 XP
        }
    };

    if (isDone || step === 4) {
        return (
            <div className="daily-done-card card">
                <CheckCircle size={48} color="#10b981" />
                <h3>Daily Challenge Complete!</h3>
                <p>You've earned your bonus +20 XP for today. Come back tomorrow for more!</p>
            </div>
        );
    }

    return (
        <div className="daily-challenge-container">
            {step === 1 && (
                <div className="daily-intro card">
                    <Zap size={40} color="#f59e0b" className="zap-icon" />
                    <h2>Daily Prompt Quest</h2>
                    <p>Complete 2 challenges to earn a bonus **20 XP**!</p>
                    <div className="quest-list">
                        <div className="quest-item"><CheckCircle size={16} /> 1x Prompt Rating</div>
                        <div className="quest-item"><CheckCircle size={16} /> 1x Prompt Improvement</div>
                    </div>
                    <button onClick={() => setStep(2)} className="next-btn">
                        Start Quest <PlaySquare size={18} />
                    </button>
                </div>
            )}

            {step === 2 && (
                <div className="quest-step">
                    <div className="step-count">Quest Step 1/2</div>
                    <GameRating onComplete={handleStepCompete} />
                </div>
            )}

            {step === 3 && (
                <div className="quest-step">
                    <div className="step-count">Quest Step 2/2</div>
                    <GameFix onComplete={handleStepCompete} />
                </div>
            )}
        </div>
    );
};

export default DailyChallenge;
