import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './components/Overview';
import Charts from './components/Charts';
import PostAnalytics from './components/PostAnalytics';
import AudienceInsights from './components/AudienceInsights';
import WeeklySummary from './components/WeeklySummary';
import './index.css';

function App() {
  const [theme, setTheme] = useState('light');

  // Toggle Theme
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    // Set initial theme
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  return (
    <div className="layout-container">
      <Sidebar />
      
      <main className="main-content">
        <Header theme={theme} toggleTheme={toggleTheme} />
        
        <Overview />
        
        <Charts />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', gridColumn: '1 / -1' }}>
             <PostAnalytics />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
           <AudienceInsights />
           <WeeklySummary />
        </div>
        
      </main>
    </div>
  );
}

export default App;
