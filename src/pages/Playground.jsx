import React, { useState, useEffect } from 'react';
import { Home, Gamepad2, TrendingUp, Zap, ChevronRight, User, Award, PartyPopper } from 'lucide-react';
import { useGameState } from '../hooks/useGameState';

// Game Components
import GameScenario from '../components/Playground/GameScenario';
import GameRating from '../components/Playground/GameRating';
import GameFix from '../components/Playground/GameFix';
import GameBuilder from '../components/Playground/GameBuilder';
import GameComparison from '../components/Playground/GameComparison';
import GameCompletion from '../components/Playground/GameCompletion';
import ProgressDashboard from '../components/Playground/ProgressDashboard';
import DailyChallenge from '../components/Playground/DailyChallenge';

import '../styles/Playground.css';

const gameList = [
    { id: 'scenario', name: 'Scenario Solver', icon: '🧩', category: 'Logic', desc: 'Find the best prompt for a specific situation.' },
    { id: 'rating', name: 'Quality Rater', icon: '⭐', category: 'Analysis', desc: 'Rate prompts based on clarity and effectiveness.' },
    { id: 'fix', name: 'Prompt Fixer', icon: '🔧', category: 'Engineering', desc: 'Identify and repair weak prompts.' },
    { id: 'builder', name: 'Component Builder', icon: '🏗️', category: 'Structure', desc: 'Assemble prompts from their core components.' },
    { id: 'comparison', name: 'A/B Testing', icon: '⚖️', category: 'Evaluation', desc: 'Compare two prompts and pick the winner.' },
    { id: 'completion', name: 'Fill the Gap', icon: '📝', category: 'Writing', desc: 'Complete missing parts of a structured prompt.' }
];

const Playground = () => {
    const [view, setView] = useState('hub'); // hub, games, progress, playing, daily
    const [activeGame, setActiveGame] = useState(null);
    const [tempName, setTempName] = useState('');
    const [showCelebrate, setShowCelebrate] = useState(false);
    
    const { xp, userName, certData, currentLevel, nextLevel, progressToNext, totalGames, isDailyDone, addXp, completeDaily, updateName, debugSetMaster } = useGameState();

    // Check for Master level achievement
    useEffect(() => {
        const hasCelebrated = localStorage.getItem('prompt_master_celebrated');
        if (xp >= 700 && !hasCelebrated) {
            setShowCelebrate(true);
            localStorage.setItem('prompt_master_celebrated', 'true');
        }
    }, [xp]);

    const handleGameOver = (earnedXp) => {
        if (earnedXp > 0) {
            addXp(earnedXp);
        }
    };

    const handleDailyComplete = (bonus) => {
        completeDaily(bonus);
        setTimeout(() => setView('hub'), 3000);
    };

    const handleNameSubmit = (e) => {
        e.preventDefault();
        if (tempName.trim()) {
            updateName(tempName.trim());
        }
    };

    const renderActiveGame = () => {
        switch (activeGame) {
            case 'scenario': return <GameScenario onComplete={handleGameOver} />;
            case 'rating': return <GameRating onComplete={handleGameOver} />;
            case 'fix': return <GameFix onComplete={handleGameOver} />;
            case 'builder': return <GameBuilder onComplete={handleGameOver} />;
            case 'comparison': return <GameComparison onComplete={handleGameOver} />;
            case 'completion': return <GameCompletion onComplete={handleGameOver} />;
            default: return null;
        }
    };

    return (
        <div className="playground-session">
            {/* Onboarding Overlay */}
            {!userName && (
                <div className="pg-overlay onboarding">
                    <div className="onboarding-card card">
                        <div className="user-icon-circle">
                            <User size={40} />
                        </div>
                        <h2>Welcome to the Playground!</h2>
                        <p>Please enter your name to start your prompting journey and track your personalized progress.</p>
                        <form onSubmit={handleNameSubmit}>
                            <input 
                                type="text" 
                                placeholder="Enter your full name" 
                                value={tempName}
                                onChange={(e) => setTempName(e.target.value)}
                                required 
                            />
                            <button type="submit" className="btn-primary">Start My Journey</button>
                        </form>
                    </div>
                </div>
            )}

            {/* Celebration Popup */}
            {showCelebrate && (
                <div className="pg-overlay celebrate">
                    <div className="celebrate-card card">
                        <PartyPopper size={60} className="party-icon" />
                        <h2>🎉 Congratulations!</h2>
                        <p>You have reached Master Level in **The Art of Prompt**!</p>
                        <p>You have unlocked your official Certification of Achievement.</p>
                        <button onClick={() => {setShowCelebrate(false); setView('progress')}} className="btn-primary">
                            View My Certificate
                        </button>
                    </div>
                </div>
            )}

            <nav className="pg-nav">
                <button onClick={() => {setView('hub'); setActiveGame(null)}} className={view === 'hub' ? 'active' : ''}>
                    <Home size={18} /> Home
                </button>
                <button onClick={() => {setView('games'); setActiveGame(null)}} className={view === 'games' || activeGame ? 'active' : ''}>
                    <Gamepad2 size={18} /> Challenges
                </button>
                <button onClick={() => {setView('progress'); setActiveGame(null)}} className={view === 'progress' ? 'active' : ''}>
                    <TrendingUp size={18} /> Progress
                </button>
            </nav>

            <div className="pg-content">
                {view === 'hub' && (
                    <div className="pg-welcome">
                        <header className="pg-header">
                            <div className="user-greeting">
                                <span className="hello">Hello, {userName}!</span>
                            </div>
                            <h1>Prompt Learning Playground</h1>
                            <p>Master the art of AI communication through gamified learning.</p>
                        </header>
                        
                        {!isDailyDone && (
                            <div className="daily-banner" onClick={() => setView('daily')}>
                                <Zap size={20} />
                                <span>Daily Quest Available! Earn +20 Bonus XP</span>
                                <ChevronRight size={16} />
                            </div>
                        )}

                        <div className="quick-stats">
                            <div className="q-stat">
                                <span className="label">Grade Level</span>
                                <span className="value">{currentLevel.name}</span>
                            </div>
                            <div className="q-stat">
                                <span className="label">Total XP</span>
                                <span className="value">{xp}</span>
                            </div>
                        </div>

                        <div className="action-cards">
                            <button onClick={() => setView('games')} className="action-card primary">
                                <h3>Play Games</h3>
                                <p>Test your skills and level up</p>
                                <ChevronRight />
                            </button>
                            <button onClick={() => setView('progress')} className="action-card secondary">
                                <h3>My Dashboard</h3>
                                <p>Check your progress & badges</p>
                                <ChevronRight />
                            </button>
                        </div>
                    </div>
                )}

                {view === 'daily' && (
                    <DailyChallenge isDone={isDailyDone} onComplete={handleDailyComplete} />
                )}

                {view === 'games' && !activeGame && (
                    <div className="pg-games-grid">
                        <div className="grid-header">
                            <h2>Choose Your Challenge</h2>
                        </div>
                        <div className="games-list">
                            {gameList.map(game => (
                                <button key={game.id} onClick={() => setActiveGame(game.id)} className="game-select-card">
                                    <span className="game-icon">{game.icon}</span>
                                    <div className="game-info">
                                        <div className="game-category">{game.category}</div>
                                        <h3>{game.name}</h3>
                                        <p>{game.desc}</p>
                                    </div>
                                    <ChevronRight size={20} />
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {activeGame && (
                    <div className="pg-playing-area">
                        <button className="back-btn" onClick={() => setActiveGame(null)}>← Back to Challenges</button>
                        {renderActiveGame()}
                    </div>
                )}

                {view === 'progress' && (
                    <ProgressDashboard 
                        xp={xp} 
                        userName={userName}
                        certData={certData}
                        currentLevel={currentLevel} 
                        nextLevel={nextLevel} 
                        progressToNext={progressToNext}
                        totalGames={totalGames}
                    />
                )}
            </div>
        </div>
    );
};

export default Playground;
