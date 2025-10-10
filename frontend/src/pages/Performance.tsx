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

interface PerformanceReview {
  id: number;
  employee_id: number;
  rating: number;
  comments: string;
  review_date: string;
}

interface FormData {
  employeeId: string;
  rating: number;
  comments: string;
  reviewDate: string;
}

const Performance: React.FC = () => {
  const [reviews, setReviews] = useState<PerformanceReview[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState<FormData>({ employeeId: '', rating: 1, comments: '', reviewDate: '' });

  useEffect(() => {
    fetchReviews();
    fetchEmployees();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await axios.get('https://hr-management-system-zh7q-git-main-meenabaruvas-projects.vercel.app/api/performance');
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching performance reviews', error);
      // Fallback to localStorage
      const stored = localStorage.getItem('performance');
      if (stored) {
        setReviews(JSON.parse(stored));
      } else {
        const defaults = [
          { id: 1, employee_id: 1, rating: 4, comments: 'Good performance', review_date: '2023-10-01' },
          { id: 2, employee_id: 2, rating: 5, comments: 'Excellent work', review_date: '2023-10-01' },
        ];
        setReviews(defaults);
        localStorage.setItem('performance', JSON.stringify(defaults));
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await axios.post('https://hr-management-system-zh7q-git-main-meenabaruvas-projects.vercel.app/api/performance', form);
      fetchReviews();
    } catch (error) {
      console.error('Error adding performance review', error);
      // Fallback to localStorage
      const newReview = { id: Date.now(), employee_id: parseInt(form.employeeId), rating: form.rating, comments: form.comments, review_date: form.reviewDate };
      const updated = [...reviews, newReview];
      setReviews(updated);
      localStorage.setItem('performance', JSON.stringify(updated));
    }
    setForm({ employeeId: '', rating: 1, comments: '', reviewDate: '' });
  };

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        {/* @ts-ignore */}
        <Link to="/" className="btn btn-secondary">🏠 Go to Dashboard</Link>
      </div>
      <h1 className="text-center mb-4">Performance Reviews</h1>
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row">
          <div className="col-md-6">
            <select className="form-control mb-2" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })} required>
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
            <input type="number" className="form-control mb-2" placeholder="Rating (1-5)" min="1" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: parseInt(e.target.value) })} required />
            <input type="date" className="form-control mb-2" placeholder="Review Date" value={form.reviewDate} onChange={(e) => setForm({ ...form, reviewDate: e.target.value })} required />
          </div>
          <div className="col-md-6">
            <textarea className="form-control mb-2" placeholder="Comments" value={form.comments} onChange={(e) => setForm({ ...form, comments: e.target.value })} required></textarea>
            <button type="submit" className="btn btn-primary w-100">Add Review</button>
          </div>
        </div>
      </form>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee ID</th>
            <th>Rating</th>
            <th>Comments</th>
            <th>Review Date</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review) => (
            <tr key={review.id}>
              <td>{review.id}</td>
              <td>{review.employee_id}</td>
              <td>{review.rating}</td>
              <td>{review.comments}</td>
              <td>{review.review_date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Performance;