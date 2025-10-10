import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

interface Counts {
  employees: number;
  attendance: number;
  leaves: number;
  performance: number;
}

const Dashboard: React.FC = () => {
  const [counts, setCounts] = useState<Counts>({ employees: 0, attendance: 0, leaves: 0, performance: 0 });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const empRes = await axios.get('https://backend-pc748knbg-meenabaruvas-projects.vercel.app/api/employees');
        const attRes = await axios.get('https://backend-pc748knbg-meenabaruvas-projects.vercel.app/api/attendance');
        const leaveRes = await axios.get('https://backend-pc748knbg-meenabaruvas-projects.vercel.app/api/leaves');
        const perfRes = await axios.get('https://backend-pc748knbg-meenabaruvas-projects.vercel.app/api/performance');
        setCounts({
          employees: empRes.data.length,
          attendance: attRes.data.length,
          leaves: leaveRes.data.length,
          performance: perfRes.data.length,
        });
      } catch (error) {
        console.error('Error fetching counts', error);
        // Load counts from localStorage
        const empCount = localStorage.getItem('employees') ? JSON.parse(localStorage.getItem('employees')).length : 0;
        const attCount = localStorage.getItem('attendance') ? JSON.parse(localStorage.getItem('attendance')).length : 0;
        const leaveCount = localStorage.getItem('leaves') ? JSON.parse(localStorage.getItem('leaves')).length : 0;
        const perfCount = localStorage.getItem('performance') ? JSON.parse(localStorage.getItem('performance')).length : 0;
        setCounts({ employees: empCount, attendance: attCount, leaves: leaveCount, performance: perfCount });
      }
    };
    fetchCounts();
  }, []);

  return (
    <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: '100vh', padding: '20px 0' }}>
      <div className="container mt-5">
        <div className="text-center mb-4">
          <h1 className="text-white mb-2" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>HR Management System</h1>
          <h2 className="text-white" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>Dashboard</h2>
        </div>
        <div className="row">
          <div className="col-md-3 mb-4">
            <div className="card text-center shadow-lg border-0" style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '15px' }}>
              <div className="card-body">
                <div className="mb-3">
                  <i className="fas fa-users fa-3x text-primary"></i>
                </div>
                <h5 className="card-title">Total Employees</h5>
                <h3 className="card-text text-primary">{counts.employees}</h3>
                {/* @ts-ignore */}
                <Link to="/employees" className="btn btn-primary btn-lg">Manage Employees</Link>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="card text-center shadow-lg border-0" style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '15px' }}>
              <div className="card-body">
                <div className="mb-3">
                  <i className="fas fa-user-check fa-3x text-primary"></i>
                </div>
                <h5 className="card-title">Total Attendance</h5>
                <h3 className="card-text text-primary">{counts.attendance}</h3>
                {/* @ts-ignore */}
                <Link to="/attendance" className="btn btn-primary btn-lg">Manage Attendance</Link>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="card text-center shadow-lg border-0" style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '15px' }}>
              <div className="card-body">
                <div className="mb-3">
                  <i className="fas fa-calendar-times fa-3x text-primary"></i>
                </div>
                <h5 className="card-title">Total Leaves</h5>
                <h3 className="card-text text-primary">{counts.leaves}</h3>
                {/* @ts-ignore */}
                <Link to="/leaves" className="btn btn-primary btn-lg">Manage Leaves</Link>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="card text-center shadow-lg border-0" style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '15px' }}>
              <div className="card-body">
                <div className="mb-3">
                  <i className="fas fa-tasks fa-3x text-primary"></i>
                </div>
                <h5 className="card-title">Performance Reviews</h5>
                <h3 className="card-text text-primary">{counts.performance}</h3>
                {/* @ts-ignore */}
                <Link to="/performance" className="btn btn-primary btn-lg">Manage Reviews</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-5">
          {/* @ts-ignore */}
          <Link to="/reports" className="btn btn-primary btn-lg shadow">📊 View Reports & Analytics</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;