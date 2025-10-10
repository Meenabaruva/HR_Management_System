import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
  hire_date: string;
  native_place: string;
  department: string;
  email: string;
}

interface LeaveRecord {
  id: number;
  employee_id: number;
  start_date: string;
  end_date: string;
  reason: string;
  status: string;
}

interface FormData {
  employeeId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
}

const Leaves: React.FC = () => {
  const [leaves, setLeaves] = useState<LeaveRecord[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState<FormData>({ employeeId: '', startDate: '', endDate: '', reason: '', status: 'Pending' });

  useEffect(() => {
    fetchLeaves();
    fetchEmployees();
  }, []);

  const fetchLeaves = async () => {
    try {
      const response = await axios.get('https://hr-management-system-zh7q-git-main-meenabaruvas-projects.vercel.app/api/leaves');
      setLeaves(response.data);
    } catch (error) {
      console.error('Error fetching leaves', error);
      // Fallback to localStorage
      const stored = localStorage.getItem('leaves');
      if (stored) {
        setLeaves(JSON.parse(stored));
      } else {
        const defaults = [
          { id: 1, employee_id: 1, start_date: '2023-10-05', end_date: '2023-10-07', reason: 'Vacation', status: 'Approved' },
          { id: 2, employee_id: 2, start_date: '2023-10-10', end_date: '2023-10-12', reason: 'Sick Leave', status: 'Pending' },
        ];
        setLeaves(defaults);
        localStorage.setItem('leaves', JSON.stringify(defaults));
      }
    }
  };

  const fetchEmployees = () => {
    const stored = localStorage.getItem('employees');
    if (stored) {
      setEmployees(JSON.parse(stored));
    } else {
      const defaults = [
        { id: 1, name: 'John Doe', position: 'Manager', salary: 50000, hire_date: '2020-01-01', native_place: 'City A', department: 'HR', email: 'john@example.com' },
        { id: 2, name: 'Jane Smith', position: 'Developer', salary: 60000, hire_date: '2019-05-15', native_place: 'City B', department: 'IT', email: 'jane@example.com' }
      ];
      setEmployees(defaults);
      localStorage.setItem('employees', JSON.stringify(defaults));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://hr-management-system-zh7q-git-main-meenabaruvas-projects.vercel.app/api/leaves', form);
      fetchLeaves();
    } catch (error) {
      console.error('Error adding leave', error);
      // Fallback to localStorage
      const newLeave = { id: Date.now(), employee_id: parseInt(form.employeeId), start_date: form.startDate, end_date: form.endDate, reason: form.reason, status: form.status };
      const updated = [...leaves, newLeave];
      setLeaves(updated);
      localStorage.setItem('leaves', JSON.stringify(updated));
    }
    setForm({ employeeId: '', startDate: '', endDate: '', reason: '', status: 'Pending' });
  };

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        {/* @ts-ignore */}
        <Link to="/" className="btn btn-secondary">🏠 Go to Dashboard</Link>
      </div>
      <h1 className="text-center mb-4">Leave Management</h1>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row">
          <div className="col-md-6">
            <select className="form-control mb-2" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })} required>
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
            <input type="date" className="form-control mb-2" placeholder="Start Date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
            <input type="date" className="form-control mb-2" placeholder="End Date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
          </div>
          <div className="col-md-6">
            <input type="text" className="form-control mb-2" placeholder="Reason" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} required />
            <select className="form-control mb-2" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
            <button type="submit" className="btn btn-primary w-100">Submit Leave</button>
          </div>
        </div>
      </form>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee ID</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.id}</td>
              <td>{leave.employee_id}</td>
              <td>{leave.start_date}</td>
              <td>{leave.end_date}</td>
              <td>{leave.reason}</td>
              <td>{leave.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Leaves;