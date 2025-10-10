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

interface AttendanceRecord {
  id: number;
  employee_id: number;
  date: string;
  status: string;
}

interface FormData {
  employeeId: string;
  date: string;
  status: string;
}

const Attendance: React.FC = () => {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState<FormData>({ employeeId: '', date: '', status: 'present' });

  useEffect(() => {
    fetchAttendance();
    fetchEmployees();
  }, []);

  const fetchAttendance = async () => {
    try {
      const response = await axios.get('https://hr-management-system-zh7q-git-main-meenabaruvas-projects.vercel.app/api/attendance');
      setAttendance(response.data);
    } catch (error) {
      console.error('Error fetching attendance', error);
      // Fallback to localStorage
      const stored = localStorage.getItem('attendance');
      if (stored) {
        setAttendance(JSON.parse(stored));
      } else {
        const defaults = [
          { id: 1, employee_id: 1, date: '2023-10-01', status: 'present' },
          { id: 2, employee_id: 2, date: '2023-10-01', status: 'absent' },
          { id: 3, employee_id: 1, date: '2023-10-02', status: 'present' },
          { id: 4, employee_id: 2, date: '2023-10-02', status: 'late' },
        ];
        setAttendance(defaults);
        localStorage.setItem('attendance', JSON.stringify(defaults));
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
      await axios.post('https://hr-management-system-zh7q-git-main-meenabaruvas-projects.vercel.app/api/attendance', form);
      fetchAttendance();
    } catch (error) {
      console.error('Error adding attendance', error);
      // Fallback to localStorage
      const newAttendance = { id: Date.now(), employee_id: parseInt(form.employeeId), date: form.date, status: form.status };
      const updated = [...attendance, newAttendance];
      setAttendance(updated);
      localStorage.setItem('attendance', JSON.stringify(updated));
    }
    setForm({ employeeId: '', date: '', status: 'present' });
  };

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        {/* @ts-ignore */}
        <Link to="/" className="btn btn-secondary">🏠 Go to Dashboard</Link>
      </div>
      <h1 className="text-center mb-4">Attendance Management</h1>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row">
          <div className="col-md-4">
            <select className="form-control mb-2" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })} required>
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <input type="date" className="form-control mb-2" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          </div>
          <div className="col-md-4">
            <select className="form-control mb-2" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
            </select>
            <button type="submit" className="btn btn-primary w-100">Mark Attendance</button>
          </div>
        </div>
      </form>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee ID</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((att) => (
            <tr key={att.id}>
              <td>{att.id}</td>
              <td>{att.employee_id}</td>
              <td>{att.date}</td>
              <td>{att.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Attendance;