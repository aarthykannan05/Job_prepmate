
import React, { useState } from 'react';
import { useUserProgress } from '../context/UserProgressContext.jsx';
import './PlacementTracker.css'; 

function PlacementTracker() {
    const { progress, addApplication, deleteApplication } = useUserProgress();
    
    const [newApp, setNewApp] = useState({
        company: '',
        role: '',
        dateApplied: '',
        status: 'Applied' 
    });

    const handleChange = (e) => {
        setNewApp({ ...newApp, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newApp.company || !newApp.role || !newApp.dateApplied) {
            alert("Please fill in Company, Role, and Date Applied.");
            return;
        }
        addApplication(newApp); // Use context function to add
        // Reset form
        setNewApp({ company: '', role: '', dateApplied: '', status: 'Applied' }); 
    };

    const getStatusClass = (status) => {
        if (status.includes('Interview')) return 'status-Interview';
        if (status.includes('Rejected')) return 'status-Rejected';
        if (status.includes('Offer')) return 'status-Offer';
        return 'status-Applied';
    };

    return (
        <div className="tracker-container">
            <h1>Placement Tracker 📈</h1>
            
            {/* --- Application Input Form --- */}
            <form onSubmit={handleSubmit} className="tracker-form">
                {/* ... (Input fields as defined in your JSX) ... */}
                <div>
                    <label htmlFor="company">Company</label>
                    <input type="text" id="company" name="company" value={newApp.company} onChange={handleChange} placeholder="e.g., Google" required />
                </div>
                <div>
                    <label htmlFor="role">Role</label>
                    <input type="text" id="role" name="role" value={newApp.role} onChange={handleChange} placeholder="e.g., Jr. Developer" required />
                </div>
                <div>
                    <label htmlFor="dateApplied">Date Applied</label>
                    <input type="date" id="dateApplied" name="dateApplied" value={newApp.dateApplied} onChange={handleChange} required />
                </div>
                <div>
                    <label htmlFor="status">Status</label>
                    <select id="status" name="status" value={newApp.status} onChange={handleChange}>
                        <option value="Applied">Applied</option>
                        <option value="Interview Scheduled">Interview Scheduled</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Offer Received">Offer Received</option>
                    </select>
                </div>
                <button type="submit" className="btn-primary">Add Application</button>
            </form>

            <h2>Current Applications ({progress.trackedApplications.length})</h2>

            {/* --- Application List --- */}
            <div className="applications-list">
                {progress.trackedApplications.length === 0 ? (
                    <p>No applications tracked yet. Start tracking above!</p>
                ) : (
                    progress.trackedApplications.map(app => (
                        <div 
                            key={app.id} 
                            className="application-card"
                            // Color based on status
                            style={{ borderLeftColor: 
                                app.status.includes('Offer') ? '#4CAF50' : 
                                app.status.includes('Interview') ? '#FFC107' : 
                                app.status.includes('Rejected') ? '#F44336' : '#2196F3'
                            }}
                        >
                            <button className="delete-btn" onClick={() => deleteApplication(app.id)} title="Delete Application">🗑️</button>
                            <div className="card-header">
                                <h3>{app.company}</h3>
                                <p>{app.role}</p>
                            </div>
                            <div className="card-body">
                                <p>Date Applied: <strong>{app.dateApplied}</strong></p>
                                <p>Status: 
                                    <span className={`card-status ${getStatusClass(app.status)}`}>
                                        {app.status}
                                    </span>
                                </p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default PlacementTracker;