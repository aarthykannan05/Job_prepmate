
import React, { useState, useEffect } from 'react';
import mcqData from '../data/mcqData'; 
import { useUserProgress } from '../context/UserProgressContext.jsx'; 
import './MCQPractice.css'; 

function MCQPractice() {
    const { updateMcqScore } = useUserProgress();
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [feedback, setFeedback] = useState('');

    useEffect(() => {
        const shuffledQuestions = mcqData.sort(() => Math.random() - 0.5);
        setQuestions(shuffledQuestions);
    }, []);

    const currentQuestion = questions[currentQuestionIndex];

    const handleOptionSelect = (option) => {
        if (selectedOption) return; 
        setSelectedOption(option);

        const isCorrect = option === currentQuestion.answer;

        if (isCorrect) {
            setScore(s => s + 1);
            setFeedback('✅ Correct! Good job.');
        } else {
            setFeedback(`❌ Incorrect. The correct answer was: ${currentQuestion.answer}`);
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex === questions.length - 1) {
            setIsFinished(true);
            updateMcqScore(score + (selectedOption === currentQuestion.answer ? 1 : 0)); 
            return;
        }

        setSelectedOption(null);
        setFeedback('');
        setCurrentQuestionIndex(i => i + 1);
    };

    const handleRestart = () => {
        const shuffledQuestions = mcqData.sort(() => Math.random() - 0.5);
        setQuestions(shuffledQuestions);
        setCurrentQuestionIndex(0);
        setScore(0);
        setIsFinished(false);
        setSelectedOption(null);
        setFeedback('');
        updateMcqScore(0); 
    }

    if (!currentQuestion && !isFinished) {
        return <div className="mcq-container">Loading questions...</div>;
    }

    // --- Quiz Finished View ---
    if (isFinished) {
        return (
            <div className="mcq-container results-card">
                <h2>Quiz Complete! 🎉</h2>
                <p>Your Final Score: <span className="score-text">{score} / {questions.length}</span></p>
                <button onClick={handleRestart} className="btn-primary">Try Again</button>
            </div>
        );
    }

    // --- Quiz In Progress View ---
    return (
        <div className="mcq-container">
            <h2>MCQ Practice</h2>
            <p className="progress-text">Question {currentQuestionIndex + 1} of {questions.length} | Current Score: {score}</p>
            
            <div className="question-card">
                <h3>{currentQuestion.question}</h3>
                <div className="options-list">
                    {currentQuestion.options.map((option, index) => (
                        <button
                            key={index}
                            className={`option-btn ${selectedOption === option ? (option === currentQuestion.answer ? 'correct' : 'incorrect') : ''}`}
                            onClick={() => handleOptionSelect(option)}
                            disabled={selectedOption !== null} // Disable after selection
                        >
                            {option}
                        </button>
                    ))}
                </div>
                
                {feedback && <p className={`feedback-text ${selectedOption === currentQuestion.answer ? 'correct-feedback' : 'incorrect-feedback'}`}>{feedback}</p>}
                
                <button 
                    onClick={handleNextQuestion} 
                    className="btn-primary next-btn"
                    disabled={selectedOption === null} // Disable until an option is selected
                >
                    {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                </button>
            </div>
        </div>
    );
}

export default MCQPractice;