import React, { useState, useEffect } from 'react';
import { Layout, Check, X, ArrowRight, CheckCircle, XCircle } from 'lucide-react';
import { promptExamples } from '../../data/promptExamples';

const GameComparison = ({ onComplete }) => {
  const [scenario, setScenario] = useState(null);
  const [selected, setSelected] = useState(null);
  const [isReverse, setIsReverse] = useState(false);

  const loadRandom = () => {
    const random = promptExamples[Math.floor(Math.random() * promptExamples.length)];
    setScenario(random);
    setIsReverse(Math.random() > 0.5);
    setSelected(null);
  };

  useEffect(() => {
    loadRandom();
  }, []);

  const handleSelect = (choice) => {
    if (selected) return;
    setSelected(choice);
  };

  const handleNext = () => {
    const correct = (selected === 'A' && !isReverse) || (selected === 'B' && isReverse);
    onComplete(correct ? 10 : 0);
    loadRandom();
  };

  if (!scenario) return null;

  const optionA = isReverse ? scenario.bad : scenario.good;
  const optionB = isReverse ? scenario.good : scenario.bad;
  const correctChoice = isReverse ? 'B' : 'A';

  return (
    <div className="game-card comparison-mode">
      <h3>Prompt Comparison Game</h3>
      <p className="game-desc">Which of these two prompts is better for an AI? (Topic: {scenario.topic})</p>
      
      <div className="comparison-grid">
        <button 
          onClick={() => handleSelect('A')} 
          disabled={!!selected}
          className={`compare-box ${selected === 'A' ? (correctChoice === 'A' ? 'correct' : 'wrong') : ''}`}
        >
          <div className="label">Option A</div>
          <p>"{optionA}"</p>
        </button>
        <button 
          onClick={() => handleSelect('B')} 
          disabled={!!selected}
          className={`compare-box ${selected === 'B' ? (correctChoice === 'B' ? 'correct' : 'wrong') : ''}`}
        >
          <div className="label">Option B</div>
          <p>"{optionB}"</p>
        </button>
      </div>

      {selected && (
        <div className={`explanation-box ${selected === correctChoice ? 'correct' : 'wrong'}`}>
          <div className="status">
            {selected === correctChoice ? <CheckCircle /> : <XCircle />}
            <span>{selected === correctChoice ? 'Well Done!' : 'Not Quite!'}</span>
          </div>
          <p><strong>Strong Version Reason:</strong> {scenario.goodReason}</p>
          <p><strong>Weak Version Reason:</strong> {scenario.badReason}</p>
          
          <button onClick={handleNext} className="next-btn">
            Next Comparison <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default GameComparison;
