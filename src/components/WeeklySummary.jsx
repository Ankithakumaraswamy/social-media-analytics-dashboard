import React from 'react';
import { Sparkles } from 'lucide-react';
import { weeklySummaryText } from '../data/dummyData';
import './WeeklySummary.css';

const WeeklySummary = () => {
  return (
    <div className="weekly-summary glass">
      <div className="ws-header">
        <div className="icon-wrapper">
          <Sparkles size={20} className="sparkle-icon" />
        </div>
        <h3>Weekly Insights Summary</h3>
      </div>
      <p className="ws-text">{weeklySummaryText}</p>
      <button className="ws-btn">View Detailed Report</button>
    </div>
  );
};

export default WeeklySummary;
