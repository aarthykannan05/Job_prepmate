
import React from 'react';

const features = [
    { title: "MCQ Practice", description: "Test your fundamentals and core concepts.", icon: "🧠" },
    { title: "Coding Practice", description: "Sharpen your problem-solving skills with challenges.", icon: "💻" },
    { title: "Placement Tracker", description: "Organize, monitor, and manage all your job applications.", icon: "📋" }
];

function Home() {
  return (
    <div className="home-container"> 
      <h1 className="hero-title">
        Welcome to Job Prepmate! <span role="img" aria-label="brain">🧠</span>
      </h1>
      <p className="hero-subtitle">
        Your **AI-powered** platform for job readiness. <br/> Boost your interview success rate with focused practice and tracking.
      </p>

      <div className="feature-cards"> 
        {features.map((feature, index) => (
          <div key={index} className="card feature-card-item">
            <div className="card-icon">{feature.icon}</div>
            <h3 className="card-title">{feature.title}</h3>
            <p className="card-description">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;