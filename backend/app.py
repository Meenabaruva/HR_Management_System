from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os
from dotenv import load_dotenv
from datetime import datetime
from urllib.parse import urlparse

load_dotenv()

app = Flask(__name__)
CORS(app, resources={
    r"/api/*": {
        "origins": ["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3001", "http://127.0.0.1:3001", "http://localhost:3002", "http://127.0.0.1:3002", "https://meenabaruva.github.io"],
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})


database_url = os.getenv("DATABASE_URL", "sqlite:///hr.db")

# If it's a Neon Postgres URL, ensure SSL is used
if database_url.startswith("postgres://") or database_url.startswith("postgresql://"):
    if "sslmode" not in database_url:
        if "?" in database_url:
            database_url += "&sslmode=require"
        else:
            database_url += "?sslmode=require"

app.config["SQLALCHEMY_DATABASE_URI"] = database_url
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False


# try:
#     with app.app_context():
#         db.create_all()
# except Exception as e:
#     print(f"Database initialization failed: {e}")
#     # Continue without database

# Models
class Employee(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    position = db.Column(db.String(100), nullable=False)
    salary = db.Column(db.Float, nullable=False)
    hire_date = db.Column(db.Date, nullable=False)
    native_place = db.Column(db.String(100), nullable=False)
    department = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)

class Attendance(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    employee_id = db.Column(db.Integer, db.ForeignKey('employee.id'), nullable=False)
    date = db.Column(db.String(10), nullable=False)
    status = db.Column(db.String(20), nullable=False)

class Leave(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    employee_id = db.Column(db.Integer, db.ForeignKey('employee.id'), nullable=False)
    start_date = db.Column(db.String(10), nullable=False)
    end_date = db.Column(db.String(10), nullable=False)
    reason = db.Column(db.String(200), nullable=False)
    status = db.Column(db.String(20), default='Pending')

class PerformanceReview(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    employee_id = db.Column(db.Integer, db.ForeignKey('employee.id'), nullable=False)
    rating = db.Column(db.Integer, nullable=False)
    comments = db.Column(db.String(500), nullable=False)
    review_date = db.Column(db.String(10), nullable=False)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)
    role = db.Column(db.String(50), nullable=False)

# Routes
@app.route('/')
def home():
    return {'message': 'HR Management System API', 'status': 'running'}

# Routes
@app.route('/api/employees', methods=['GET'])
def get_employees():
    try:
        employees = Employee.query.all()
        return jsonify([{'id': e.id, 'name': e.name, 'position': e.position, 'salary': e.salary, 'hire_date': str(e.hire_date), 'native_place': e.native_place, 'department': e.department, 'email': e.email} for e in employees])
    except Exception as e:
        return jsonify({'error': 'Failed to fetch employees', 'details': str(e)}), 500

@app.route('/api/employees', methods=['POST'])
def add_employee():
    data = request.get_json()
    try:
        hire_date = datetime.strptime(data['hire_date'], '%Y-%m-%d').date()
        new_emp = Employee(name=data['name'], position=data['position'], salary=data['salary'], hire_date=hire_date, native_place=data['native_place'], department=data['department'], email=data['email'])
        db.session.add(new_emp)
        db.session.commit()
        return jsonify({'id': new_emp.id, 'name': new_emp.name, 'position': new_emp.position, 'salary': new_emp.salary, 'hire_date': str(new_emp.hire_date), 'native_place': new_emp.native_place, 'department': new_emp.department, 'email': new_emp.email})
    except Exception as e:
        return jsonify({'error': 'Failed to add employee', 'details': str(e)}), 500

@app.route('/api/employees/<int:id>', methods=['DELETE'])
def delete_employee(id):
    try:
        emp = Employee.query.get_or_404(id)
        db.session.delete(emp)
        db.session.commit()
        return jsonify({'message': 'Deleted'})
    except Exception as e:
        return jsonify({'error': 'Failed to delete employee', 'details': str(e)}), 500

@app.route('/api/attendance', methods=['GET'])
def get_attendance():
    attendance = Attendance.query.all()
    return jsonify([{'id': a.id, 'employee_id': a.employee_id, 'date': a.date, 'status': a.status} for a in attendance])

@app.route('/api/attendance', methods=['POST'])
def add_attendance():
    data = request.get_json()
    new_att = Attendance(employee_id=data['employeeId'], date=data['date'], status=data['status'])
    db.session.add(new_att)
    db.session.commit()
    return jsonify({'id': new_att.id, 'employee_id': new_att.employee_id, 'date': new_att.date, 'status': new_att.status})

@app.route('/api/leaves', methods=['GET'])
def get_leaves():
    leaves = Leave.query.all()
    return jsonify([{'id': l.id, 'employee_id': l.employee_id, 'start_date': l.start_date, 'end_date': l.end_date, 'reason': l.reason, 'status': l.status} for l in leaves])

@app.route('/api/leaves', methods=['POST'])
def add_leave():
    data = request.get_json()
    new_leave = Leave(employee_id=data['employeeId'], start_date=data['startDate'], end_date=data['endDate'], reason=data['reason'], status=data.get('status', 'Pending'))
    db.session.add(new_leave)
    db.session.commit()
    return jsonify({'id': new_leave.id, 'employee_id': new_leave.employee_id, 'start_date': new_leave.start_date, 'end_date': new_leave.end_date, 'reason': new_leave.reason, 'status': new_leave.status})

@app.route('/api/performance', methods=['GET'])
def get_performance():
    reviews = PerformanceReview.query.all()
    return jsonify([{'id': r.id, 'employee_id': r.employee_id, 'rating': r.rating, 'comments': r.comments, 'review_date': r.review_date} for r in reviews])

@app.route('/api/performance', methods=['POST'])
def add_performance():
    data = request.get_json()
    new_review = PerformanceReview(employee_id=data['employeeId'], rating=data['rating'], comments=data['comments'], review_date=data['reviewDate'])
    db.session.add(new_review)
    db.session.commit()
    return jsonify({'id': new_review.id, 'employee_id': new_review.employee_id, 'rating': new_review.rating, 'comments': new_review.comments, 'review_date': new_review.review_date})

@app.route('/api/users/login', methods=['POST'])
def login():
    data = request.get_json()
    return jsonify({'message': 'Login successful', 'role': 'admin'})

@app.route('/api/reports/employees', methods=['GET'])
def get_employee_report():
    employees = Employee.query.all()
    report = [{'id': e.id, 'name': e.name, 'position': e.position, 'salary': e.salary, 'hire_date': str(e.hire_date), 'native_place': e.native_place, 'department': e.department, 'email': e.email} for e in employees]
    return jsonify(report)

@app.route('/api/reports/attendance', methods=['GET'])
def get_attendance_report():
    attendance = Attendance.query.all()
    report = [{'id': a.id, 'employee_id': a.employee_id, 'date': a.date, 'status': a.status} for a in attendance]
    return jsonify(report)

@app.route('/api/reports/leaves', methods=['GET'])
def get_leaves_report():
    leaves = Leave.query.all()
    report = [{'id': l.id, 'employee_id': l.employee_id, 'start_date': l.start_date, 'end_date': l.end_date, 'reason': l.reason, 'status': l.status} for l in leaves]
    return jsonify(report)

@app.route('/api/reports/performance', methods=['GET'])
def get_performance_report():
    reviews = PerformanceReview.query.all()
    report = [{'id': r.id, 'employee_id': r.employee_id, 'rating': r.rating, 'comments': r.comments, 'review_date': r.review_date} for r in reviews]
    return jsonify(report)