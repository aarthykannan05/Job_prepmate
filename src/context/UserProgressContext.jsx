
import React, { createContext, useState, useContext } from 'react';

export const UserProgressContext = createContext();
export const UserProgressProvider = ({ children }) => {
    
   
    const [progress, setProgress] = useState({
        mcqScore: 0,
        completedCodingChallengeIds: [], 
        trackedApplications: [{ id: 1, company: "TechCorp Solutions", role: "Frontend Developer", dateApplied: "2025-05-01", status: "Interview Scheduled" },
        ],
    });
    const updateMcqScore = (score) => {
        setProgress(prev => ({ ...prev, mcqScore: score }));
    };

    const addApplication = (application) => {
        const newApplication = { ...application, id: Date.now() }; 
        setProgress(prev => ({ 
            ...prev, 
            trackedApplications: [...prev.trackedApplications, newApplication] 
        }));
    };

    const deleteApplication = (id) => {
        setProgress(prev => ({ 
            ...prev, 
            trackedApplications: prev.trackedApplications.filter(app => app.id !== id) 
        }));
    };

    return (
        <UserProgressContext.Provider value={{ progress, updateMcqScore, addApplication, deleteApplication }}>
            {children}
        </UserProgressContext.Provider>
    );
};

export const useUserProgress = () => useContext(UserProgressContext);