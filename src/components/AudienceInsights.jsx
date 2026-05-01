import React from 'react';
import { audienceDemographics } from '../data/dummyData';
import './AudienceInsights.css';

const AudienceInsights = () => {
  return (
    <div className="audience-insights glass-card">
      <div className="ai-header mb-4">
        <h3>Audience Demographics</h3>
      </div>
      
      <div className="ai-content">
        <div className="demographics-section">
          <h4 className="text-sm text-muted mb-3">Age Groups</h4>
          <div className="age-bars">
            {audienceDemographics.ageGroups.map((group, index) => (
              <div key={index} className="age-bar-wrapper">
                <div className="age-label text-sm">{group.range}</div>
                <div className="age-progress-container">
                  <div 
                    className="age-progress-fill" 
                    style={{ width: `${group.percentage}%` }}
                  ></div>
                </div>
                <div className="age-value text-sm font-medium">{group.percentage}%</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="demographics-section">
          <h4 className="text-sm text-muted mb-3">Gender Ratio</h4>
          <div className="gender-bars">
            {audienceDemographics.gender.map((item, index) => (
              <div key={index} className="gender-item">
                <div className="gender-info flex-between mb-2">
                  <div className="legend-item">
                    <span className="legend-dot" style={{ backgroundColor: item.color }}></span>
                    <span className="text-sm">{item.type}</span>
                  </div>
                  <span className="text-sm font-medium">{item.percentage}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${item.percentage}%`, background: item.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AudienceInsights;
