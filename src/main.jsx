import React, { useCallback, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App, { AppErrorBoundary } from './App.jsx';
import ComingSoon, { isBeforeLaunch } from './ComingSoon.jsx';
import { countVisits } from './visits.js';
import './fonts.css';
import './styles.css';
import './tailwind.css'; // after styles.css, so utility classes win

function Site() {
  const [waiting, setWaiting] = useState(isBeforeLaunch);
  const launch = useCallback(() => setWaiting(false), []);
  return waiting ? <ComingSoon onLaunch={launch} /> : <App />;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <Site />
    </AppErrorBoundary>
  </React.StrictMode>
);
countVisits();
