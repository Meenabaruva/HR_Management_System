from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from pymongo import MongoClient
from datetime import datetime

load_dotenv()

app = Flask(__name__)
CORS(app, resources={
    r"/api/*": {
        "origins": [
            "http://localhost:3000", "http://127.0.0.1:3000",
            "http://localhost:3001", "http://127.0.0.1:3001",
            "http://localhost:3002", "http://127.0.0.1:3002",
            "https://meenabaruva.github.io"
        ],
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})

# -----------------------------
# ✅ Configure Database
# -----------------------------
mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/hrms")
client = MongoClient(mongo_uri)
db = client.hrms
# -----------------------------

# -----------------------------
# ROUTES
# -----------------------------
@app.route('/')
def home():
    return {'message': 'HR Management System API', 'status': 'running'}

# ✅ Your routes stay as they are
# (no need to change anything below this line)

@app.route('/api/employees', methods=['GET'])
def get_employees():
    try:
        employees = list(db.employees.find({}, {'_id': 0}))
        return jsonify(employees)
    except Exception as e:
        return jsonify({'error': 'Failed to fetch employees', 'details': str(e)}), 500

@app.route('/api/employees', methods=['POST'])
def add_employee():
    data = request.get_json()
    try:
        # Get next id
        last_emp = db.employees.find_one(sort=[('id', -1)])
        next_id = (last_emp['id'] + 1) if last_emp else 1
        employee = {
            'id': next_id,
            'name': data['name'],
            'position': data['position'],
            'salary': float(data['salary']),
            'hire_date': data['hire_date'],
            'native_place': data['native_place'],
            'department': data['department'],
            'email': data['email']
        }
        db.employees.insert_one(employee)
        return jsonify(employee)
    except Exception as e:
        return jsonify({'error': 'Failed to add employee', 'details': str(e)}), 500

@app.route('/api/employees/<int:id>', methods=['DELETE'])
def delete_employee(id):
    try:
        result = db.employees.delete_one({'id': id})
        if result.deleted_count == 0:
            return jsonify({'error': 'Employee not found'}), 404
        return jsonify({'message': 'Deleted'})
    except Exception as e:
        return jsonify({'error': 'Failed to delete employee', 'details': str(e)}), 500

@app.route('/api/attendance', methods=['GET'])
def get_attendance():
    try:
        attendance = list(db.attendance.find({}, {'_id': 0}))
        return jsonify(attendance)
    except Exception as e:
        return jsonify({'error': 'Failed to fetch attendance', 'details': str(e)}), 500

@app.route('/api/attendance', methods=['POST'])
def add_attendance():
    data = request.get_json()
    try:
        last_att = db.attendance.find_one(sort=[('id', -1)])
        next_id = (last_att['id'] + 1) if last_att else 1
        att = {
            'id': next_id,
            'employee_id': data['employeeId'],
            'date': data['date'],
            'status': data['status']
        }
        db.attendance.insert_one(att)
        return jsonify(att)
    except Exception as e:
        return jsonify({'error': 'Failed to add attendance', 'details': str(e)}), 500

@app.route('/api/leaves', methods=['GET'])
def get_leaves():
    try:
        leaves = list(db.leaves.find({}, {'_id': 0}))
        return jsonify(leaves)
    except Exception as e:
        return jsonify({'error': 'Failed to fetch leaves', 'details': str(e)}), 500

@app.route('/api/leaves', methods=['POST'])
def add_leave():
    data = request.get_json()
    try:
        last_leave = db.leaves.find_one(sort=[('id', -1)])
        next_id = (last_leave['id'] + 1) if last_leave else 1
        leave = {
            'id': next_id,
            'employee_id': data['employeeId'],
            'start_date': data['startDate'],
            'end_date': data['endDate'],
            'reason': data['reason'],
            'status': data.get('status', 'Pending')
        }
        db.leaves.insert_one(leave)
        return jsonify(leave)
    except Exception as e:
        return jsonify({'error': 'Failed to add leave', 'details': str(e)}), 500

@app.route('/api/performance', methods=['GET'])
def get_performance():
    try:
        reviews = list(db.performance.find({}, {'_id': 0}))
        return jsonify(reviews)
    except Exception as e:
        return jsonify({'error': 'Failed to fetch performance', 'details': str(e)}), 500

@app.route('/api/performance', methods=['POST'])
def add_performance():
    data = request.get_json()
    try:
        last_review = db.performance.find_one(sort=[('id', -1)])
        next_id = (last_review['id'] + 1) if last_review else 1
        review = {
            'id': next_id,
            'employee_id': data['employeeId'],
            'rating': data['rating'],
            'comments': data['comments'],
            'review_date': data['reviewDate']
        }
        db.performance.insert_one(review)
        return jsonify(review)
    except Exception as e:
        return jsonify({'error': 'Failed to add performance', 'details': str(e)}), 500
