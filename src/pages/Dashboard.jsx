
import React from 'react';
import { useUserProgress } from '../context/UserProgressContext.jsx';
import './Dashboard.css';

function Dashboard() {
    const { progress } = useUserProgress();

    
    const totalApplications = progress.trackedApplications.length;
    const applicationsByStatus = progress.trackedApplications.reduce((acc, app) => {
        acc[app.status] = (acc[app.status] || 0) + 1;
        return acc;
    }, {});

    const totalChallenges = 2; 
    const completedChallenges = progress.completedCodingChallengeIds.length;
    const codingProgress = totalChallenges > 0 
        ? Math.round((completedChallenges / totalChallenges) * 100) 
        : 0;

    return (
        <div className="dashboard-container">
            <h1 className="dashboard-title">Your Job Prepmate Dashboard</h1>
            <p className="dashboard-subtitle">A consolidated view of your preparation and application status.</p>

            {/* --- 1. Preparation Summary --- */}
            <div className="summary-section">
                <h2>Preparation Summary</h2>
                <div className="summary-cards">
                    
                    {/* MCQ Card */}
                    <div className="summary-card mcq-card">
                        <div className="card-icon">🧠</div>
                        <h3>Latest MCQ Score</h3>
                        <p className="score-value">{progress.mcqScore || 0} / 3</p>
                        <span className="card-hint">From the last quiz attempt.</span>
                    </div>

                    {/* Coding Card */}
                    <div className="summary-card coding-card">
                        <div className="card-icon">💻</div>
                        <h3>Coding Progress</h3>
                        <p className="score-value">{completedChallenges} / {totalChallenges}</p>
                        <div className="progress-bar-shell">
                            <div className="progress-bar-fill" style={{ width: `${codingProgress}%` }}></div>
                        </div>
                        <span className="card-hint">{codingProgress}% Challenges Completed</span>
                    </div>

                </div>
            </div>
            
            <hr />

            {/* --- 2. Application Tracker Summary --- */}
            <div className="summary-section">
                <h2>Application Tracker Summary</h2>
                <div className="application-stats">
                    
                    <div className="stat-box total-box">
                        <p className="stat-label">Total Applications</p>
                        <p className="stat-value">{totalApplications}</p>
                    </div>

                    <div className="stat-box interview-box">
                        <p className="stat-label">Interview Scheduled</p>
                        <p className="stat-value">{applicationsByStatus['Interview Scheduled'] || 0}</p>
                    </div>

                    <div className="stat-box offer-box">
                        <p className="stat-label">Offer Received</p>
                        <p className="stat-value">{applicationsByStatus['Offer Received'] || 0}</p>
                    </div>

                    <div className="stat-box rejected-box">
                        <p className="stat-label">Rejected</p>
                        <p className="stat-value">{applicationsByStatus['Rejected'] || 0}</p>
                    </div>

                </div>
                {totalApplications === 0 && (
                    <p className="empty-message">Start tracking applications on the Tracker page!</p>
                )}
            </div>
        </div>
    );
}

export default Dashboard;