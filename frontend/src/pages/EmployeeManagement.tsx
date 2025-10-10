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

interface FormData {
  name: string;
  position: string;
  salary: string;
  hire_date: string;
  native_place: string;
  department: string;
  email: string;
}

const EmployeeManagement: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState<FormData>({
    name: '', position: '', salary: '', hire_date: '', native_place: '', department: '', email: ''
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('https://backend-pc748knbg-meenabaruvas-projects.vercel.app/api/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees', error);
      // Load from localStorage for demo
      const stored = localStorage.getItem('employees');
      if (stored) {
        setEmployees(JSON.parse(stored));
      } else {
        // Set default employees for demo
        const defaults = [
          { id: 1, name: 'John Doe', position: 'Manager', salary: 50000, hire_date: '2020-01-01', native_place: 'City A', department: 'HR', email: 'john@example.com' },
          { id: 2, name: 'Jane Smith', position: 'Developer', salary: 60000, hire_date: '2019-05-15', native_place: 'City B', department: 'IT', email: 'jane@example.com' }
        ];
        setEmployees(defaults);
        localStorage.setItem('employees', JSON.stringify(defaults));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://backend-pc748knbg-meenabaruvas-projects.vercel.app/api/employees', form);
      setForm({ name: '', position: '', salary: '', hire_date: '', native_place: '', department: '', email: '' });
      fetchEmployees();
    } catch (error) {
      console.error('Error adding employee', error);
      // Add locally for demo
      const newEmployee = { ...form, id: Date.now(), salary: parseFloat(form.salary) };
      const updated = [...employees, newEmployee];
      setEmployees(updated);
      localStorage.setItem('employees', JSON.stringify(updated));
      setForm({ name: '', position: '', salary: '', hire_date: '', native_place: '', department: '', email: '' });
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://backend-pc748knbg-meenabaruvas-projects.vercel.app/api/employees/${id}`);
      fetchEmployees();
    } catch (error) {
      console.error('Error deleting employee', error);
      // Delete locally for demo
      const updated = employees.filter(emp => emp.id !== id);
      setEmployees(updated);
      localStorage.setItem('employees', JSON.stringify(updated));
    }
  };

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        {/* @ts-ignore */}
        <Link to="/" className="btn btn-secondary">🏠 Go to Dashboard</Link>
      </div>
      <h1 className="text-center mb-4">Employee Management</h1>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row">
          <div className="col-md-6">
            <input type="text" className="form-control mb-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input type="text" className="form-control mb-2" placeholder="Position" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} required />
            <input type="number" className="form-control mb-2" placeholder="Salary" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} required />
            <input type="date" className="form-control mb-2" placeholder="Hire Date" value={form.hire_date} onChange={(e) => setForm({ ...form, hire_date: e.target.value })} required />
          </div>
          <div className="col-md-6">
            <input type="text" className="form-control mb-2" placeholder="Native Place" value={form.native_place} onChange={(e) => setForm({ ...form, native_place: e.target.value })} required />
            <input type="text" className="form-control mb-2" placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} required />
            <input type="email" className="form-control mb-2" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            <button type="submit" className="btn btn-primary w-100">Add Employee</button>
          </div>
        </div>
      </form>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Hire Date</th>
            <th>Native Place</th>
            <th>Department</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.position}</td>
              <td>{emp.salary}</td>
              <td>{emp.hire_date}</td>
              <td>{emp.native_place}</td>
              <td>{emp.department}</td>
              <td>{emp.email}</td>
              <td><button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeManagement;