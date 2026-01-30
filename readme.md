📘 Tuition Management System

A full-stack web application for tuition centers to manage students, attendance, fees, and reports with an admin-only dashboard.

Built using Django REST Framework + React, designed to work smoothly on desktop and mobile.

🚀 Features
🔐 Authentication

Secure admin login (JWT based)

Protected routes (frontend & backend)

👨‍🎓 Student Management

Create, view, and delete students

Store class (1–12), board, parent details

Admin-only access

📋 Attendance

Mark students as Present / Absent

Auto date handling

Duplicate attendance prevention

Attendance history with filters

💰 Fees Management

Record monthly fees

Track paid / unpaid status

View fee history

📊 Reports

Daily attendance summary

Present vs Absent count

Total fees, paid fees, pending fees

📱 Responsive UI

Mobile-friendly layouts

Clean admin dashboard

Simple navigation

🛠 Tech Stack
Backend

Python

Django

Django REST Framework

JWT Authentication

SQLite (can be upgraded to PostgreSQL)

Frontend

React (Vite)

React Router

Fetch API

CSS

📂 Project Structure
studentManage/
│
├── backend/
│   ├── core/
│   ├── backend/
│   └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── api/
│   │   └── auth/
│   └── index.html
│
├── .gitignore
└── README.md

⚙️ Backend Setup
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver


Backend runs on:

http://127.0.0.1:8000

⚙️ Frontend Setup
cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:5173

🔑 Login

Use the admin credentials created via:

python manage.py createsuperuser


Only admin users can:

Create students

Mark attendance

Manage fees

View reports

📌 API Highlights

POST /api/login/ – JWT login

GET /api/students/ – List students

POST /api/attendance/ – Mark attendance

GET /api/attendance/history/ – Attendance reports

POST /api/fees/ – Add fees

🔒 Security Notes

JWT-based authentication

Protected admin APIs

.env excluded via .gitignore

🌱 Future Enhancements

SMS notifications for absentees

Monthly & yearly reports

Role-based access (teacher, admin)

CSV export

WhatsApp alerts

Cloud deployment

📈 Use Cases

Tuition centers

Coaching institutes

Small schools

Personal tutors

🤝 Contribution

This project is currently under active development.
Feel free to fork and enhance.