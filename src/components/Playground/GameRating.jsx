import React, { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { promptExamples } from '../../data/promptExamples';

const GameRating = ({ onComplete }) => {
  const [currentScenario, setCurrentScenario] = useState(null);
  const [selected, setSelected] = useState(null);
  const [currentIsStrong, setCurrentIsStrong] = useState(false);

  const loadRandom = () => {
    const random = promptExamples[Math.floor(Math.random() * promptExamples.length)];
    const isStrongSelection = Math.random() > 0.5;
    setCurrentScenario(random);
    setCurrentIsStrong(isStrongSelection);
    setSelected(null);
  };

  useEffect(() => {
    loadRandom();
  }, []);

  const handleSelect = (choice) => {
    if (selected !== null) return;
    setSelected(choice);
  };

  const handleNext = () => {
    onComplete(selected === currentIsStrong ? 10 : 0);
    loadRandom();
  };

  if (!currentScenario) return null;

  return (
    <div className="game-card rating-mode">
      <h3>Prompt Rating Game</h3>
      <p className="game-desc">Is this a Weak or Strong prompt for an AI?</p>
      
      <div className="prompt-display">
        "{currentIsStrong ? currentScenario.good : currentScenario.bad}"
      </div>

      <div className="rating-actions">
        <button 
          onClick={() => handleSelect(false)} 
          disabled={selected !== null}
          className={`btn-rate weak ${selected === false ? (currentIsStrong ? 'wrong' : 'correct') : ''}`}
        >
          Weak
        </button>
        <button 
          onClick={() => handleSelect(true)} 
          disabled={selected !== null}
          className={`btn-rate strong ${selected === true ? (currentIsStrong ? 'correct' : 'wrong') : ''}`}
        >
          Strong
        </button>
      </div>

      {selected !== null && (
        <div className={`explanation-box ${selected === currentIsStrong ? 'correct' : 'wrong'}`}>
          <div className="status">
            {selected === currentIsStrong ? <CheckCircle /> : <XCircle />}
            <span>{selected === currentIsStrong ? 'Correct!' : 'Wrong!'}</span>
          </div>
          <p>{currentIsStrong ? currentScenario.goodReason : currentScenario.badReason}</p>
          <button onClick={handleNext} className="next-btn">Next Challenge <ArrowRight size={18} /></button>
        </div>
      )}
    </div>
  );
};

export default GameRating;
