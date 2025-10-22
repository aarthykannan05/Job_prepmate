
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

import Dashboard from './pages/Dashboard'; 
import MCQPractice from './pages/MCQPractice';
import CodingPractice from './pages/CodingPractice';
import PlacementTracker from './pages/PlacementTracker';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="content-area">
          <Routes>
        
            <Route path="/" element={<Dashboard />} /> 
           

            <Route path="/mcq" element={<MCQPractice />} />
            <Route path="/coding" element={<CodingPractice />} />
            <Route path="/tracker" element={<PlacementTracker />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;