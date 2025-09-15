import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

function Statistics() {
  const [taskStats, setTaskStats] = useState({ completed: 0, pending: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 获取任务统计数据
  const fetchTaskStatistics = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/tasks/statistics');
      setTaskStats(response.data);
    } catch (err) {
      setError('Failed to fetch task statistics. Please try again later.');
      console.error('Fetch task statistics error:', err);
    } finally {
      setLoading(false);
    }
  };

  // 组件挂载时获取统计数据
  useEffect(() => {
    fetchTaskStatistics();
  }, []);

  // 饼图数据
  const pieData = [
    { name: 'Completed', value: taskStats.completed },
    { name: 'Pending', value: taskStats.pending }
  ];

  // 饼图颜色
  const COLORS = ['#4caf50', '#ff9800'];

  // 自定义工具提示
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{
          backgroundColor: 'white',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '4px'
        }}>
          <p style={{ margin: 0 }}>{`${payload[0].name}: ${payload[0].value}`}</p>
          <p style={{ margin: '5px 0 0 0', fontSize: '0.85rem', color: '#666' }}>
            {`${((payload[0].value / (taskStats.completed + taskStats.pending)) * 100).toFixed(1)}%`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="stats-container">
      <h2 className="stats-title">Task Statistics</h2>
      
      {error && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>Loading statistics...</div>
      ) : (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={true}
                outerRadius={150}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
          
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Task Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>
                  {taskStats.completed}
                </div>
                <div style={{ color: '#666' }}>Completed Tasks</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800' }}>
                  {taskStats.pending}
                </div>
                <div style={{ color: '#666' }}>Pending Tasks</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2196f3' }}>
                  {taskStats.completed + taskStats.pending}
                </div>
                <div style={{ color: '#666' }}>Total Tasks</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Statistics;