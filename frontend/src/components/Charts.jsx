import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Sample data
const lineData = [
  { name: 'Jan', shipments: 400, revenue: 2400 },
  { name: 'Feb', shipments: 300, revenue: 1398 },
  { name: 'Mar', shipments: 500, revenue: 9800 },
  { name: 'Apr', shipments: 278, revenue: 3908 },
  { name: 'May', shipments: 489, revenue: 4800 },
  { name: 'Jun', shipments: 639, revenue: 3800 },
];

const pieData = [
  { name: 'Delivered', value: 400 },
  { name: 'In Transit', value: 300 },
  { name: 'Pending', value: 100 },
  { name: 'Cancelled', value: 50 },
];

const COLORS = ['#00FF41', '#00D4FF', '#FFA500', '#FF4444'];

export const ShipmentTrendChart = () => (
  <div className="bg-[#0f0f1a] border border-white/5 rounded-xl p-6">
    <h3 className="text-lg font-black text-white uppercase mb-6">Shipment Trends</h3>
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={lineData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
        <XAxis dataKey="name" stroke="#888" />
        <YAxis stroke="#888" />
        <Tooltip 
          contentStyle={{ 
            background: '#0f0f1a', 
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px'
          }} 
        />
        <Legend />
        <Line type="monotone" dataKey="shipments" stroke="#3d3d8e" strokeWidth={2} />
        <Line type="monotone" dataKey="revenue" stroke="#00D4FF" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export const RevenueBarChart = () => (
  <div className="bg-[#0f0f1a] border border-white/5 rounded-xl p-6">
    <h3 className="text-lg font-black text-white uppercase mb-6">Monthly Revenue</h3>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={lineData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
        <XAxis dataKey="name" stroke="#888" />
        <YAxis stroke="#888" />
        <Tooltip 
          contentStyle={{ 
            background: '#0f0f1a', 
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px'
          }} 
        />
        <Legend />
        <Bar dataKey="revenue" fill="#3d3d8e" />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const StatusPieChart = () => (
  <div className="bg-[#0f0f1a] border border-white/5 rounded-xl p-6">
    <h3 className="text-lg font-black text-white uppercase mb-6">Shipment Status</h3>
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={pieData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {pieData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

const Charts = {
  ShipmentTrendChart,
  RevenueBarChart,
  StatusPieChart,
};

export default Charts;