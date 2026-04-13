import React, { useState, useEffect } from 'react';
import { Edit3, CheckCircle, RefreshCw, ArrowRight } from 'lucide-react';
import { promptExamples } from '../../data/promptExamples';

const GameCompletion = ({ onComplete }) => {
  const [scenario, setScenario] = useState(null);
  const [blanked, setBlanked] = useState("");
  const [answer, setAnswer] = useState("");
  const [input, setInput] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);

  const loadRandom = () => {
    const random = promptExamples[Math.floor(Math.random() * promptExamples.length)];
    const text = random.good;
    
    // Pick a keyword to blank out (topic, level, or format)
    const words = text.split(' ');
    const blankIdx = Math.floor(Math.random() * words.length);
    const target = words[blankIdx].replace(/[.,?!]/g, "");
    
    if (target.length < 3) { // Avoid blanking tiny words
        loadRandom();
        return;
    }

    const newText = words.map((w, i) => i === blankIdx ? "________" : w).join(' ');
    
    setScenario(random);
    setBlanked(newText);
    setAnswer(target.toLowerCase());
    setInput("");
    setIsCorrect(null);
  };

  useEffect(() => {
    loadRandom();
  }, []);

  const checkAnswer = () => {
    const correct = input.trim().toLowerCase() === answer;
    setIsCorrect(correct);
  };

  const handleNext = () => {
    onComplete(isCorrect ? 10 : 0);
    loadRandom();
  };

  if (!blanked) return null;

  return (
    <div className="game-card completion-mode">
      <h3>Prompt Completion</h3>
      <p className="game-desc">Fill in the missing word to complete this strong prompt:</p>
      
      <div className="prompt-display">
        "{blanked}"
      </div>

      <div className="input-group">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type missing word..."
          disabled={isCorrect !== null}
          onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
        />
        <button onClick={checkAnswer} disabled={isCorrect !== null || !input.trim()}>Check</button>
      </div>

      {isCorrect !== null && (
        <div className={`explanation-box ${isCorrect ? 'correct' : 'wrong'}`}>
          <div className="status">
            {isCorrect ? <CheckCircle /> : <RefreshCw />}
            <span>{isCorrect ? 'Correct!' : `The word was: ${answer}`}</span>
          </div>
          <p><strong>Full Prompt:</strong> "{scenario.good}"</p>
          <p><strong>Reasoning:</strong> {scenario.goodReason}</p>
          
          <button onClick={handleNext} className="next-btn">
            Next Completion <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default GameCompletion;
