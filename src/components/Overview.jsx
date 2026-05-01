import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { overviewData } from '../data/dummyData';
import './Overview.css';

const Overview = () => {
  return (
    <div className="overview-grid">
      {overviewData.map((item, index) => (
        <div key={index} className="overview-card glass-card">
          <h3 className="text-muted text-sm">{item.title}</h3>
          <div className="overview-main">
            <h2 className="overview-value">{item.value}</h2>
            <div className={`indicator ${item.trend === 'up' ? 'positive' : 'negative'}`}>
              {item.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
              <span>{Math.abs(item.change)}%</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Overview;
