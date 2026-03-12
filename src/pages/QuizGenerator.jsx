import React, { useState } from 'react';
import { Brain, CheckCircle, XCircle, RefreshCw, Trophy, ChevronRight, BookOpen, FlaskConical, Calculator, Globe, Lightbulb } from 'lucide-react';
import '../styles/QuizGenerator.css';

// ============================================================
// BUILT-IN QUESTION BANK  — 50+ questions across 5 subjects
// ============================================================
const QUESTION_BANK = {
    math: {
        label: 'Mathematics',
        icon: '🔢',
        color: '#4f46e5',
        questions: [
            { q: 'What is 7 × 8?', options: ['54', '56', '64', '48'], answer: '56', explanation: '7 × 8 = 56. A quick trick: 7 × 8 = 7 × 4 × 2 = 28 × 2 = 56.' },
            { q: 'What is the square root of 144?', options: ['11', '14', '12', '13'], answer: '12', explanation: '12 × 12 = 144, so √144 = 12.' },
            { q: 'Solve for x: 2x + 6 = 14', options: ['x = 3', 'x = 4', 'x = 10', 'x = 8'], answer: 'x = 4', explanation: '2x = 14 − 6 = 8, so x = 4.' },
            { q: 'What is 25% of 200?', options: ['25', '40', '50', '75'], answer: '50', explanation: '25% = 1/4. 200 ÷ 4 = 50.' },
            { q: 'What is 3² + 4²?', options: ['7', '14', '25', '49'], answer: '25', explanation: '9 + 16 = 25. This is related to the Pythagorean theorem (3-4-5 triangle).' },
            { q: 'What is the perimeter of a square with side 9cm?', options: ['18cm', '36cm', '81cm', '27cm'], answer: '36cm', explanation: 'Perimeter = 4 × side = 4 × 9 = 36cm.' },
            { q: 'Simplify: 3(x + 4) when x = 2', options: ['14', '18', '10', '24'], answer: '18', explanation: '3(2 + 4) = 3 × 6 = 18.' },
            { q: 'What is the LCM of 4 and 6?', options: ['24', '10', '12', '8'], answer: '12', explanation: 'LCM(4, 6) = 12 because 12 is the smallest number divisible by both 4 and 6.' },
            { q: 'If a triangle has angles 45° and 90°, what is the third angle?', options: ['30°', '45°', '60°', '50°'], answer: '45°', explanation: 'Angles in a triangle sum to 180°. 180 − 90 − 45 = 45°.' },
            { q: 'What is 0.75 as a fraction?', options: ['3/5', '7/10', '3/4', '2/3'], answer: '3/4', explanation: '0.75 = 75/100 = 3/4 when simplified.' },
        ]
    },
    science: {
        label: 'Science',
        icon: '🔬',
        color: '#059669',
        questions: [
            { q: 'What gas do plants absorb during photosynthesis?', options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'], answer: 'Carbon Dioxide', explanation: 'Plants absorb CO₂ and release O₂ during photosynthesis, using sunlight as energy.' },
            { q: 'What is the chemical symbol for water?', options: ['WO', 'H₂O', 'HO₂', 'W₂O'], answer: 'H₂O', explanation: 'Water has 2 Hydrogen atoms and 1 Oxygen atom — H₂O.' },
            { q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Jupiter', 'Mercury', 'Mars'], answer: 'Mars', explanation: 'Mars appears red due to iron oxide (rust) on its surface.' },
            { q: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Vacuole'], answer: 'Mitochondria', explanation: 'The mitochondria produce ATP energy for the cell through cellular respiration.' },
            { q: 'What force keeps planets in orbit around the sun?', options: ['Magnetism', 'Friction', 'Gravity', 'Electrostatic force'], answer: 'Gravity', explanation: 'Gravity is the universal attractive force between masses. The Sun\'s gravity keeps planets in orbit.' },
            { q: 'At what temperature does water boil at sea level?', options: ['90°C', '212°C', '100°C', '110°C'], answer: '100°C', explanation: 'Water boils at 100°C (212°F) at standard atmospheric pressure.' },
            { q: 'What is the largest organ in the human body?', options: ['Liver', 'Lungs', 'Skin', 'Brain'], answer: 'Skin', explanation: 'Skin is the largest organ — an adult\'s skin weighs about 4kg and covers ~2 square meters.' },
            { q: 'What type of rock is formed from cooled lava?', options: ['Sedimentary', 'Metamorphic', 'Igneous', 'Limestone'], answer: 'Igneous', explanation: 'Igneous rocks form when molten magma or lava cools and solidifies.' },
            { q: 'How many chambers does the human heart have?', options: ['2', '3', '5', '4'], answer: '4', explanation: 'The heart has 4 chambers: left & right atria, and left & right ventricles.' },
            { q: 'What is the speed of light?', options: ['300,000 km/s', '150,000 km/s', '3,000 km/s', '30,000 km/s'], answer: '300,000 km/s', explanation: 'Light travels at approximately 299,792 km/s in a vacuum — about 300,000 km/s.' },
        ]
    },
    history: {
        label: 'History',
        icon: '🏛️',
        color: '#b45309',
        questions: [
            { q: 'In what year did World War II end?', options: ['1942', '1947', '1945', '1943'], answer: '1945', explanation: 'WWII ended in 1945 — Germany surrendered in May, Japan in September after atomic bombs.' },
            { q: 'Who was the first President of the United States?', options: ['John Adams', 'Thomas Jefferson', 'Benjamin Franklin', 'George Washington'], answer: 'George Washington', explanation: 'George Washington served as the 1st US President from 1789 to 1797.' },
            { q: 'Which ancient wonder was located in Egypt?', options: ['Colosseum', 'Hanging Gardens', 'Great Pyramid of Giza', 'Lighthouse of Alexandria only'], answer: 'Great Pyramid of Giza', explanation: 'The Great Pyramid of Giza is the only ancient wonder still mostly intact.' },
            { q: 'The Industrial Revolution began in which country?', options: ['France', 'Germany', 'USA', 'Britain'], answer: 'Britain', explanation: 'The Industrial Revolution began in Britain in the 18th century, driven by coal, steam, and textiles.' },
            { q: 'In what year did man first land on the moon?', options: ['1965', '1971', '1969', '1967'], answer: '1969', explanation: 'Apollo 11 landed on the moon on July 20, 1969. Neil Armstrong was first to walk on it.' },
            { q: 'Who invented the telephone?', options: ['Thomas Edison', 'Nikola Tesla', 'Alexander Graham Bell', 'Michael Faraday'], answer: 'Alexander Graham Bell', explanation: 'Alexander Graham Bell is credited with inventing the telephone in 1876.' },
            { q: 'Which empire was the largest in history by land area?', options: ['Roman Empire', 'British Empire', 'Ottoman Empire', 'Mongol Empire'], answer: 'British Empire', explanation: 'At its peak in the 1920s, the British Empire covered about 24% of Earth\'s land.' },
            { q: 'The Renaissance period began in which country?', options: ['France', 'Spain', 'Italy', 'Greece'], answer: 'Italy', explanation: 'The Renaissance (meaning "rebirth") began in Italy in the 14th century, centered on Florence.' },
            { q: 'Which country gifted the Statue of Liberty to the USA?', options: ['Britain', 'Canada', 'France', 'Spain'], answer: 'France', explanation: 'France gifted the Statue of Liberty to the USA in 1886 as a symbol of friendship.' },
            { q: 'The Berlin Wall fell in what year?', options: ['1987', '1991', '1985', '1989'], answer: '1989', explanation: 'The Berlin Wall fell on November 9, 1989, symbolising the end of the Cold War in Europe.' },
        ]
    },
    english: {
        label: 'English',
        icon: '📖',
        color: '#7c3aed',
        questions: [
            { q: 'What is the plural of "child"?', options: ['Childs', 'Childrens', 'Children', 'Childes'], answer: 'Children', explanation: '"Child" is an irregular noun — its plural is "children", not "childs".' },
            { q: 'Which of these is a simile?', options: ['"The wind roared."', '"Her heart is ice."', '"He runs like the wind."', '"The trees danced."'], answer: '"He runs like the wind."', explanation: 'A simile uses "like" or "as" to compare two things. "He runs like the wind" is a simile.' },
            { q: 'What is the antonym of "brave"?', options: ['Bold', 'Cowardly', 'Strong', 'Fierce'], answer: 'Cowardly', explanation: 'An antonym is the opposite. The opposite of brave is cowardly.' },
            { q: 'Which literary device is used in "The sun smiled down on us"?', options: ['Simile', 'Alliteration', 'Personification', 'Hyperbole'], answer: 'Personification', explanation: 'Personification gives human qualities to non-human things. The sun can\'t smile — this is personification.' },
            { q: 'What is the past tense of "run"?', options: ['Runned', 'Running', 'Ran', 'Runs'], answer: 'Ran', explanation: '"Run" is an irregular verb. Its past tense is "ran", not "runned".' },
            { q: 'In "Romeo and Juliet", who wrote it?', options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'J.R.R. Tolkien'], answer: 'William Shakespeare', explanation: 'William Shakespeare wrote Romeo and Juliet around 1594-1596.' },
            { q: 'What does a protagonist mean?', options: ['The villain', 'A side character', 'The main character', 'The narrator'], answer: 'The main character', explanation: 'The protagonist is the main character in a story — the hero or central figure.' },
            { q: 'Which is an example of alliteration?', options: ['"She cried all night."', '"Peter Piper picked peppers."', '"The cake was delicious."', '"He is as tall as a tree."'], answer: '"Peter Piper picked peppers."', explanation: 'Alliteration is the repetition of the same starting consonant sound. "Peter Piper picked peppers" — all P sounds.' },
            { q: 'What does "omniscient" mean in narration?', options: ['First-person', 'Knowing only one character\'s thoughts', 'All-knowing narrator', 'Unknown narrator'], answer: 'All-knowing narrator', explanation: 'An omniscient narrator knows the thoughts, feelings, and actions of all characters.' },
            { q: 'What type of poem has 14 lines?', options: ['Haiku', 'Ode', 'Sonnet', 'Limerick'], answer: 'Sonnet', explanation: 'A sonnet has exactly 14 lines. Shakespeare\'s sonnets are the most famous examples.' },
        ]
    },
    ai: {
        label: 'AI & Prompting',
        icon: '🤖',
        color: '#db2777',
        questions: [
            { q: 'What does "AI" stand for?', options: ['Automated Interface', 'Artificial Intelligence', 'Automatic Integration', 'Advanced Input'], answer: 'Artificial Intelligence', explanation: 'AI stands for Artificial Intelligence — machines that can perform thinking tasks like learning and problem solving.' },
            { q: 'Which keyword makes a prompt give a persona to the AI?', options: ['Format:', 'Explain:', 'Act as:', 'Help me:'], answer: 'Act as:', explanation: '"Act as:" gives the AI a persona (e.g. "Act as a math teacher"). This gives context to the response.' },
            { q: 'A prompt that says "Tell me about dogs" is considered...', options: ['Perfect', 'Specific', 'Vague', 'Contextual'], answer: 'Vague', explanation: 'It has no audience, format, or purpose. The AI will guess what kind of response you want.' },
            { q: 'Why is it important to add "for a 10th grade student" to a prompt?', options: ['It shortens the answer', 'It gives the AI the target audience', 'It speeds up the response', 'It makes the topic simpler'], answer: 'It gives the AI the target audience', explanation: 'When the AI knows the audience, it adjusts vocabulary, complexity and tone for that person.' },
            { q: 'What does specifying a "format" in a prompt do?', options: ['Changes the topic', 'Tells the AI how to structure the answer', 'Makes the AI faster', 'Adds more information'], answer: 'Tells the AI how to structure the answer', explanation: 'Format instructions like "bullet points", "step-by-step", or "table" shape how the AI presents info.' },
            { q: 'Which prompt would get the best result for learning math?', options: ['"Solve 5x = 25"', '"Help me learn"', '"Explain step-by-step how to solve 5x = 25 for a beginner"', '"What is x?"'], answer: '"Explain step-by-step how to solve 5x = 25 for a beginner"', explanation: 'It has context (beginner), task (explain + solve), and format (step-by-step) — all 3 elements of a great prompt.' },
            { q: 'Using AI to write your essay word-for-word is considered...', options: ['Smart learning', 'Great research', 'Academic dishonesty', 'Creative writing'], answer: 'Academic dishonesty', explanation: 'Submitting AI-generated work as your own is dishonest. Use AI to learn, not to replace your thinking.' },
            { q: 'What is a "context" in prompt engineering?', options: ['The format of the answer', 'Background info you give the AI', 'The topic you pick', 'The word count'], answer: 'Background info you give the AI', explanation: 'Context is background information: who you are, what grade you\'re in, what subject you\'re studying.' },
            { q: 'What makes a "good" AI prompt?', options: ['Short and vague', 'Very long and complex', 'Has context, clear task and format', 'Uses big vocabulary'], answer: 'Has context, clear task and format', explanation: 'The 3 pillars of a great prompt are: Context (who), Task (what), Format (how the answer should look).' },
            { q: 'Which of these is NOT a good use of AI for students?', options: ['Brainstorming essay ideas', 'Getting step-by-step math explanations', 'Having AI take your test', 'Summarizing a difficult chapter'], answer: 'Having AI take your test', explanation: 'Using AI to cheat on tests is dishonest and stops you from actually learning the material.' },
        ]
    }
};

// Shuffle an array
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

const QuizGenerator = () => {
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [numQuestions, setNumQuestions] = useState(5);
    const [quizStarted, setQuizStarted] = useState(false);
    const [questions, setQuestions] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [score, setScore] = useState(0);
    const [results, setResults] = useState([]);
    const [quizComplete, setQuizComplete] = useState(false);

    const startQuiz = () => {
        const pool = shuffle(QUESTION_BANK[selectedSubject].questions).slice(0, numQuestions);
        // Shuffle answer options for each question
        const shuffled = pool.map(q => ({ ...q, shuffledOptions: shuffle(q.options) }));
        setQuestions(shuffled);
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setScore(0);
        setResults([]);
        setQuizComplete(false);
        setQuizStarted(true);
    };

    const handleAnswer = (option) => {
        if (selectedAnswer) return;
        setSelectedAnswer(option);
        const correct = option === questions[currentIndex].answer;
        if (correct) setScore(s => s + 1);
        setResults(prev => [...prev, { question: questions[currentIndex].q, chosen: option, correct, explanation: questions[currentIndex].explanation, correctAnswer: questions[currentIndex].answer }]);
    };

    const next = () => {
        if (currentIndex + 1 >= questions.length) {
            setQuizComplete(true);
        } else {
            setCurrentIndex(i => i + 1);
            setSelectedAnswer(null);
        }
    };

    const reset = () => {
        setSelectedSubject(null);
        setQuizStarted(false);
        setQuizComplete(false);
        setQuestions([]);
        setCurrentIndex(0);
        setSelectedAnswer(null);
        setScore(0);
        setResults([]);
    };

    const current = questions[currentIndex];
    const percentage = quizComplete ? Math.round((score / questions.length) * 100) : 0;

    const getGrade = () => {
        if (percentage >= 90) return { label: 'Excellent! 🎉', color: '#059669' };
        if (percentage >= 70) return { label: 'Good Job! 👍', color: '#4f46e5' };
        if (percentage >= 50) return { label: 'Keep Practising! 📚', color: '#d97706' };
        return { label: 'Keep Going! 💪', color: '#dc2626' };
    };

    // ---- SETUP SCREEN ----
    if (!quizStarted) {
        return (
            <div className="quiz-container">
                <div className="quiz-header">
                    <h1 className="quiz-main-title">🧠 Quiz Generator AI</h1>
                    <p className="quiz-main-subtitle">Pick a subject, choose how many questions, and test your knowledge!</p>
                </div>

                <div className="quiz-setup-card">
                    <h2 className="quiz-setup-title">Choose Your Subject</h2>
                    <div className="quiz-subject-grid">
                        {Object.entries(QUESTION_BANK).map(([key, subject]) => (
                            <button
                                key={key}
                                onClick={() => setSelectedSubject(key)}
                                className={`quiz-subject-btn ${selectedSubject === key ? 'selected' : ''}`}
                                style={selectedSubject === key ? { borderColor: subject.color, background: subject.color + '12' } : {}}
                            >
                                <span className="quiz-subject-emoji">{subject.icon}</span>
                                <span className="quiz-subject-label">{subject.label}</span>
                            </button>
                        ))}
                    </div>

                    {selectedSubject && (
                        <div className="quiz-num-section">
                            <h2 className="quiz-setup-title">How many questions?</h2>
                            <div className="quiz-num-grid">
                                {[3, 5, 8, 10].map(n => (
                                    <button
                                        key={n}
                                        onClick={() => setNumQuestions(n)}
                                        className={`quiz-num-btn ${numQuestions === n ? 'selected' : ''}`}
                                        style={numQuestions === n ? { borderColor: QUESTION_BANK[selectedSubject].color, background: QUESTION_BANK[selectedSubject].color, color: 'white' } : {}}
                                    >
                                        {n} Questions
                                    </button>
                                ))}
                            </div>

                            <button
                                className="quiz-start-btn"
                                onClick={startQuiz}
                                style={{ background: `linear-gradient(135deg, ${QUESTION_BANK[selectedSubject].color}, ${QUESTION_BANK[selectedSubject].color}cc)` }}
                            >
                                Start Quiz! <ChevronRight size={20} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // ---- RESULTS SCREEN ----
    if (quizComplete) {
        const grade = getGrade();
        return (
            <div className="quiz-container">
                <div className="quiz-results-card">
                    <div className="quiz-results-header" style={{ background: `linear-gradient(135deg, ${QUESTION_BANK[selectedSubject].color}, ${QUESTION_BANK[selectedSubject].color}aa)` }}>
                        <h2 className="quiz-results-title">Quiz Complete!</h2>
                        <div className="quiz-score-circle">
                            <span className="quiz-score-num">{score}/{questions.length}</span>
                            <span className="quiz-score-pct">{percentage}%</span>
                        </div>
                        <div className="quiz-grade-label" style={{ color: 'white', fontSize: '1.4rem', fontWeight: '800', marginTop: '0.5rem' }}>
                            {grade.label}
                        </div>
                    </div>

                    <div className="quiz-results-body">
                        <h3 className="quiz-review-title">Review Your Answers</h3>
                        {results.map((r, i) => (
                            <div key={i} className={`quiz-review-item ${r.correct ? 'correct' : 'wrong'}`}>
                                <div className="quiz-review-icon">
                                    {r.correct ? <CheckCircle size={22} color="#059669" /> : <XCircle size={22} color="#dc2626" />}
                                </div>
                                <div className="quiz-review-content">
                                    <p className="quiz-review-question"><strong>Q{i + 1}:</strong> {r.question}</p>
                                    {!r.correct && (
                                        <p className="quiz-review-wrong">Your answer: <span>{r.chosen}</span></p>
                                    )}
                                    <p className="quiz-review-correct">Correct: <strong>{r.correctAnswer}</strong></p>
                                    <p className="quiz-review-explanation">{r.explanation}</p>
                                </div>
                            </div>
                        ))}

                        <div className="quiz-results-btns">
                            <button className="quiz-retry-btn" onClick={startQuiz}
                                style={{ background: QUESTION_BANK[selectedSubject].color }}>
                                <RefreshCw size={18} /> Try Again
                            </button>
                            <button className="quiz-change-btn" onClick={reset}>
                                Change Subject
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // ---- ACTIVE QUIZ SCREEN ----
    return (
        <div className="quiz-container">
            {/* Progress Bar */}
            <div className="quiz-progress-bar-wrap">
                <div className="quiz-progress-meta">
                    <span className="quiz-progress-label">{QUESTION_BANK[selectedSubject].icon} {QUESTION_BANK[selectedSubject].label}</span>
                    <span className="quiz-progress-count">Question {currentIndex + 1} of {questions.length}</span>
                </div>
                <div className="quiz-progress-track">
                    <div className="quiz-progress-fill" style={{ width: `${((currentIndex) / questions.length) * 100}%`, background: QUESTION_BANK[selectedSubject].color }}></div>
                </div>
            </div>

            {/* Question Card */}
            <div className="quiz-question-card">
                <div className="quiz-question-banner" style={{ background: `linear-gradient(135deg, ${QUESTION_BANK[selectedSubject].color}, ${QUESTION_BANK[selectedSubject].color}aa)` }}>
                    <p className="quiz-question-text">{current.q}</p>
                </div>

                <div className="quiz-options-list">
                    {current.shuffledOptions.map((option, idx) => {
                        let btnClass = 'quiz-option';
                        if (selectedAnswer) {
                            if (option === current.answer) btnClass += ' correct';
                            else if (option === selectedAnswer && option !== current.answer) btnClass += ' wrong';
                            else btnClass += ' faded';
                        }
                        return (
                            <button key={idx} className={btnClass} onClick={() => handleAnswer(option)} disabled={!!selectedAnswer}>
                                <span className="quiz-option-letter">{String.fromCharCode(65 + idx)}</span>
                                <span>{option}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Explanation Panel */}
                {selectedAnswer && (
                    <div className={`quiz-explanation ${selectedAnswer === current.answer ? 'correct-bg' : 'wrong-bg'}`}>
                        <div className="quiz-explanation-icon">
                            {selectedAnswer === current.answer
                                ? <CheckCircle size={28} color="#059669" />
                                : <XCircle size={28} color="#dc2626" />
                            }
                        </div>
                        <div>
                            <h4 className="quiz-explanation-title">
                                {selectedAnswer === current.answer ? '✅ Correct!' : `❌ Incorrect — Answer: ${current.answer}`}
                            </h4>
                            <p className="quiz-explanation-text">{current.explanation}</p>
                            <button className="quiz-next-btn" onClick={next}
                                style={{ background: selectedAnswer === current.answer ? '#059669' : '#1e293b' }}>
                                {currentIndex + 1 >= questions.length ? 'See Results' : 'Next Question'} <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Score Tracker */}
            <div className="quiz-live-score">
                <Trophy size={16} color={QUESTION_BANK[selectedSubject].color} />
                <span>Score: <strong style={{ color: QUESTION_BANK[selectedSubject].color }}>{score}</strong> / {currentIndex + (selectedAnswer ? 1 : 0)}</span>
            </div>
        </div>
    );
};

export default QuizGenerator;
