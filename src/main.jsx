import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { AppErrorBoundary } from './App.jsx';
import './fonts.css';
import './styles.css';
import './tailwind.css'; // after styles.css, so utility classes win

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </React.StrictMode>
);
