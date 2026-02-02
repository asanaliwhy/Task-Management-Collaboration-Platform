# Task Management & Collaboration Platform

A full-stack Task Management application built with **React**, **PHP**, and **MySQL**. It features JWT authentication, a Kanban board for task tracking, and a real-time dashboard.

## Features

-   **User Authentication**: Secure Login & Register using JWT.
-   **Kanban Board**: Drag-and-drop task management interface (like Trello).
-   **Dashboard Analytics**: Visual breakdown of task status and priority using Chart.js.
-   **Team Collaboration**: Assign tasks to team members.
-   **Premium UI**: Modern Dark/Light theme design with responsiveness.

## Tech Stack

-   **Frontend**: React (Vite), React Router, Axios, React Beautiful DnD, Chart.js, Lucide React.
-   **Backend**: PHP (Native/Procedural), MySQL.
-   **Authentication**: JWT (JSON Web Tokens).

## Setup Instructions

### Backend (PHP/MySQL)

1.  Set up a MySQL Database named `task_manager`.
2.  Import `db/schema.sql` to create the necessary tables.
3.  Configure `api/config.php` with your database credentials.
4.  Serve the `api` folder using a PHP server (e.g., XAMPP, Apache, or `php -S localhost:8000`).

### Frontend (React)

1.  Navigate to the project root.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## API Endpoints

-   `POST /api/auth.php?action=register` - Register new user.
-   `POST /api/auth.php?action=login` - Login and receive JWT.
-   `GET /api/tasks.php` - Fetch all tasks.
-   `POST /api/tasks.php` - Create a new task.
-   `PUT /api/tasks.php?id={id}` - Update task status/assignee.
-   `GET /api/dashboard.php` - Fetch analytics data.

## Why this is impressive

-   **Full-Stack Implementation**: Demonstrates CRUD, Auth, and Database design.
-   **Complex State Management**: Uses React Context for global auth state.
-   **Interactive UI**: Implements Drag & Drop for intuitive task management.
