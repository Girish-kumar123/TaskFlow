
# TaskFlow - Task Management Application

TaskFlow is a task management application that helps users organize, manage, and track their daily tasks.

## Features

- Add new tasks
- Edit existing tasks
- Delete tasks
- Set task deadlines
- Update task status
- Search tasks
- Filter tasks
- View total, pending, and completed tasks

## Technologies Used

### Frontend
- React.js
- CSS
- Axios

### Backend
- Python
- Django
- Django REST Framework
- SQLite

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/Girish-kumar123/TaskFlow.git
```

### 2. Frontend Setup

```bash
npm install
npm run dev
```

### 3. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver
```

## Developer

Girish Kumar

## Screenshots

### TaskFlow - Home Page
![Home Page](screenshots/1.png)

### Taskflow - Task Management
![Task Management](screenshots/2.png)

### TaskFlow - Task Editing
![Task Editing](screenshots/3.png)

### TaskFlow - Task status
![Task Status](screenshots/4.png)
