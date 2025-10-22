
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { UserProgressProvider } from './context/UserProgressContext.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <UserProgressProvider>
      <App />
    </UserProgressProvider>
  </React.StrictMode>
);