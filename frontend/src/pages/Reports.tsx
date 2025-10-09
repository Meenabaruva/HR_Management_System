import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Reports: React.FC = () => {
  const [reportData, setReportData] = useState<any[]>([]);
  const [reportType, setReportType] = useState<string>('');

  const fetchReport = async (type: string) => {
    try {
      const response = await axios.get(`http://127.0.0.1:3001/api/reports/${type}`);
      setReportData(response.data);
      setReportType(type);
    } catch (error) {
      console.error('Error fetching report', error);
      alert('Backend not running. Please start the backend server.');
    }
  };


  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        {/* @ts-ignore */}
        <Link to="/" className="btn btn-secondary">🏠 Go to Dashboard</Link>
      </div>
      <h1 className="text-center mb-4">Reports & Analytics</h1>
      <div className="text-center mb-4">
        <button className="btn btn-primary me-2" onClick={() => fetchReport('employees')}>Employee Report</button>
        <button className="btn btn-primary me-2" onClick={() => fetchReport('attendance')}>Attendance Report</button>
        <button className="btn btn-primary me-2" onClick={() => fetchReport('leaves')}>Leave Report</button>
        <button className="btn btn-primary" onClick={() => fetchReport('performance')}>Performance Report</button>
      </div>
      {reportData.length > 0 && (
        <div>
          <h2 className="text-center mb-4">{reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report</h2>
          <table className="table table-striped">
            <thead>
              <tr>
                {Object.keys(reportData[0]).map((key) => (
                  <th key={key}>{key.replace('_', ' ').toUpperCase()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reportData.map((item, index) => (
                <tr key={index}>
                  {Object.values(item).map((value, i) => (
                    <td key={i}>{String(value)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Reports;