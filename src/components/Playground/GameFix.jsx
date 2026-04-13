import React, { useState, useEffect } from 'react';
import { Send, CheckCircle, Lightbulb, RefreshCw, ArrowRight } from 'lucide-react';
import { promptExamples } from '../../data/promptExamples';
import { evaluatePrompt } from '../../services/promptEvaluatorService';

const GameFix = ({ onComplete }) => {
  const [scenario, setScenario] = useState(null);
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);

  const loadRandom = () => {
    const random = promptExamples[Math.floor(Math.random() * promptExamples.length)];
    setScenario(random);
    setInput('');
    setResult(null);
  };

  useEffect(() => {
    loadRandom();
  }, []);

  const handleSubmit = () => {
    const analysis = evaluatePrompt(input);
    setResult(analysis);
  };

  const handleNext = () => {
    onComplete(result.score);
    loadRandom();
  };

  if (!scenario) return null;

  return (
    <div className="game-card fix-mode">
      <h3>Fix the Prompt Game</h3>
      <p className="game-desc">Improve this weak prompt to earn XP:</p>
      
      <div className="weak-prompt-display">
        <strong>Weak:</strong> "{scenario.bad}"
      </div>

      <div className="why-bad card">
        <strong>Problem:</strong> {scenario.badReason}
      </div>

      <textarea 
        placeholder="Type your improved prompt here... (Include topic, level, format, etc.)"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="game-textarea"
        disabled={!!result}
      />

      {!result && (
        <button onClick={handleSubmit} className="btn-submit" disabled={!input.trim()}>
          <Send size={18} /> Submit Improvement
        </button>
      )}

      {result && (
        <div className="result-panel">
          <div className="score-header success">
            <span>{result.feedback}</span>
            <strong>+{result.score} XP</strong>
          </div>

          {result.suggestions.length > 0 && (
            <div className="suggestions">
              <h4><Lightbulb size={16} /> Suggestions:</h4>
              <ul>
                {result.suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}

          <div className="sample-box">
            <h4>Improved Sample Answer:</h4>
            <p>"{scenario.good}"</p>
            <small>{scenario.goodReason}</small>
          </div>
          
          <button onClick={handleNext} className="next-btn">
            Continue <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};

export default GameFix;
