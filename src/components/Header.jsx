
import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        
        <h1><Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Job Prepmate</Link></h1>
        <nav>
          <Link to="/" style={{ color: 'black', margin: '0 15px', textDecoration: 'none' }}>Dashboard</Link> {/* 👈 NEW */}
          <Link to="/mcq" style={{ color: 'black', margin: '0 15px', textDecoration: 'none' }}>MCQ</Link>
          <Link to="/coding" style={{ color: 'black', margin: '0 15px', textDecoration: 'none' }}>Coding</Link>
          <Link to="/tracker" style={{ color: 'black', margin: '0 15px', textDecoration: 'none' }}>Tracker</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;