import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { followerGrowthData, engagementBreakdownData, activeTimeData } from '../data/dummyData';
import './Charts.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip glass">
        <p className="label">{`${label}`}</p>
        <p className="intro font-medium">{`${payload[0].name}: ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

const Charts = () => {
  return (
    <div className="charts-container">
      <div className="chart-card glass-card span-2">
        <div className="chart-header">
          <h3>Followers Growth</h3>
          <select className="glass-select">
            <option>Last 6 Months</option>
            <option>This Year</option>
          </select>
        </div>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={followerGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="followers" 
                name="Followers (k)"
                stroke="var(--accent-blue)" 
                strokeWidth={4}
                dot={{ r: 4, fill: 'var(--bg-card)', stroke: 'var(--accent-blue)', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: 'var(--accent-blue)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-card glass-card">
        <div className="chart-header">
          <h3>Engagement</h3>
        </div>
        <div className="chart-wrapper flex-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={engagementBreakdownData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {engagementBreakdownData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="donut-legend">
            {engagementBreakdownData.map((item, index) => (
              <div key={index} className="legend-item">
                <span className="legend-dot" style={{ backgroundColor: item.fill }}></span>
                <span className="text-sm text-muted">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="chart-card glass-card span-full">
        <div className="chart-header">
          <h3>Active Time</h3>
        </div>
        <div className="chart-wrapper h-sm">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activeTimeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-lavender)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--accent-lavender)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="users" 
                stroke="var(--accent-lavender)" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorUsers)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Charts;
