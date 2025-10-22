
import React, { useState, useEffect } from 'react';
import codingChallenges from '../data/codingChallenges';
import { useUserProgress } from '../context/UserProgressContext.jsx';
import './CodingPractice.css';

function CodingPractice() {
    const { updateCodingCompleted } = useUserProgress();
    const [challenges, setChallenges] = useState([]);
    const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
    const [userCode, setUserCode] = useState('');
    const [testResults, setTestResults] = useState(null);
    const [isPassing, setIsPassing] = useState(false);

    useEffect(() => {
        setChallenges(codingChallenges);
    }, []);

    useEffect(() => {
      
        if (challenges.length > 0) {
            setUserCode(challenges[currentChallengeIndex].initialCode);
            setTestResults(null);
            setIsPassing(false);
        }
    }, [challenges, currentChallengeIndex]);

    const currentChallenge = challenges[currentChallengeIndex];

    // Function to safely execute user code and run tests
    const runTests = () => {
        if (!currentChallenge) return;

        let results = [];
        let allPassed = true;

        try {
            // Use eval to execute the user's function definition
            // NOTE: Using eval is generally discouraged for security, but necessary for simple in-browser code execution demo.
            eval(userCode); 

            currentChallenge.tests.forEach(test => {
                let actual = 'Error';
                let passed = false;
                
                // Call the function defined in the userCode (e.g., reverseString(input))
                // For array/object inputs, we need to deep copy them before passing.
                let inputArgs = Array.isArray(test.input) ? [...test.input] : test.input; 
                
                // Dynamically call the function name from the challenge (e.g., reverseString)
                const funcName = currentChallenge.initialCode.match(/function\s+(\w+)\s*\(/)?.[1];
                
                if (funcName && typeof window[funcName] === 'function') {
                    actual = window[funcName](inputArgs);
                    
                    // Simple comparison for demonstration
                    passed = JSON.stringify(actual) === JSON.stringify(test.expected);
                }

                results.push({
                    input: JSON.stringify(test.input),
                    expected: JSON.stringify(test.expected),
                    actual: JSON.stringify(actual),
                    passed: passed
                });

                if (!passed) {
                    allPassed = false;
                }
            });

            setTestResults(results);
            setIsPassing(allPassed);

            if (allPassed) {
                // If all tests pass, update context (if not already completed)
                updateCodingCompleted(currentChallenge.id); 
            }

        } catch (error) {
            setTestResults([{ input: 'N/A', expected: 'N/A', actual: `Runtime Error: ${error.message}`, passed: false }]);
            setIsPassing(false);
        }
    };

    const handleNextChallenge = () => {
        const nextIndex = currentChallengeIndex + 1;
        if (nextIndex < challenges.length) {
            setCurrentChallengeIndex(nextIndex);
        } else {
            alert("You have completed all available challenges!");
        }
    };

    const handleChallengeSelect = (index) => {
        setCurrentChallengeIndex(index);
    }
    
    if (!currentChallenge) {
        return <div className="coding-container">Loading challenges...</div>;
    }

    return (
        <div className="coding-page-wrapper">
            
            {/* Challenge Selector - Navigation */}
            <div className="challenge-sidebar">
                <h2>Challenges</h2>
                {challenges.map((challenge, index) => (
                    <button 
                        key={challenge.id} 
                        className={`challenge-link ${index === currentChallengeIndex ? 'active' : ''}`}
                        onClick={() => handleChallengeSelect(index)}
                    >
                        {challenge.title}
                    </button>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="coding-container">
                <div className="problem-statement">
                    <h1>{currentChallenge.title} <span className={`difficulty ${currentChallenge.difficulty}`}>{currentChallenge.difficulty}</span></h1>
                    <p>{currentChallenge.description}</p>
                    
                    <h3>Starter Code</h3>
                    <pre className="starter-code-block">{currentChallenge.initialCode}</pre>
                </div>

                <div className="code-editor-section">
                    <h3>Your Solution</h3>
                    {/* Simple textarea simulating a code editor */}
                    <textarea
                        className="code-editor"
                        value={userCode}
                        onChange={(e) => setUserCode(e.target.value)}
                        placeholder="Write your JavaScript function here..."
                    ></textarea>
                    
                    <div className="code-actions">
                        <button onClick={runTests} className="btn-primary run-tests">
                            Run Tests
                        </button>
                        <button onClick={handleNextChallenge} className="btn-primary next-challenge" disabled={currentChallengeIndex === challenges.length - 1}>
                            Next Challenge
                        </button>
                    </div>
                </div>
                
                {/* Test Results Area */}
                {testResults && (
                    <div className={`results-panel ${isPassing ? 'passed' : 'failed'}`}>
                        <h2>Test Results <span className="status-icon">{isPassing ? '✅' : '❌'}</span></h2>
                        <div className="test-list">
                            {Array.isArray(testResults) && testResults.map((result, index) => (
                                <div key={index} className="test-case">
                                    <span className="test-pass-fail">{result.passed ? 'PASS' : 'FAIL'}</span>
                                    <p>Input: <code>{result.input}</code></p>
                                    <p>Expected: <code>{result.expected}</code></p>
                                    <p>Actual: <code>{result.actual}</code></p>
                                </div>
                            ))}
                        </div>
                        {isPassing && <p className="success-message">Congratulations! All tests passed.</p>}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CodingPractice;