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
      const response = await axios.get('http://127.0.0.1:3002/api/leaves');
      setLeaves(response.data);
    } catch (error) {
      console.error('Error fetching leaves', error);
      alert('Backend not running. Please start the backend server.');
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:3002/api/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees', error);
      alert('Backend not running. Please start the backend server.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://127.0.0.1:3002/api/leaves', form);
      setForm({ employeeId: '', startDate: '', endDate: '', reason: '', status: 'Pending' });
      fetchLeaves();
    } catch (error) {
      console.error('Error adding leave', error);
    }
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