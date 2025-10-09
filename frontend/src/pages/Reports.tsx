import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Reports: React.FC = () => {
  const [reportData, setReportData] = useState<any[]>([]);
  const [reportType, setReportType] = useState<string>('');

  const fetchReport = (type: string) => {
    const stored = localStorage.getItem(type);
    if (stored) {
      setReportData(JSON.parse(stored));
    } else {
      let defaults: any[] = [];
      if (type === 'employees') {
        defaults = [
          { id: 1, name: 'John Doe', position: 'Manager', salary: 50000, hire_date: '2020-01-01', native_place: 'City A', department: 'HR', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', position: 'Developer', salary: 60000, hire_date: '2019-05-15', native_place: 'City B', department: 'IT', email: 'jane@example.com' }
        ];
      } else if (type === 'attendance') {
        defaults = [
          { id: 1, employee_id: 1, date: '2023-10-01', status: 'present' },
          { id: 2, employee_id: 2, date: '2023-10-01', status: 'absent' }
        ];
      } else if (type === 'leaves') {
        defaults = [
          { id: 1, employee_id: 1, start_date: '2023-10-05', end_date: '2023-10-07', reason: 'Vacation', status: 'Approved' }
        ];
      } else if (type === 'performance') {
        defaults = [
          { id: 1, employee_id: 1, rating: 4, comments: 'Good performance', review_date: '2023-10-01' }
        ];
      }
      setReportData(defaults);
      localStorage.setItem(type, JSON.stringify(defaults));
    }
    setReportType(type);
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