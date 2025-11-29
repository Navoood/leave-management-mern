# Employee Leave Management System

## Project Overview
This is a simple internal Employee Leave Management System built using the MERN stack (MongoDB, Express, React, Node.js). It allows employees to apply for leave and track their request status, while managers can review, approve, or reject these requests. The application features role-based authentication and distinct dashboards for employees and managers.

## Features

### Authentication & Roles
*   **JWT-based Authentication**: Secure login using JSON Web Tokens.
*   **Role-Based Access**: Users are defined as either 'employee' or 'manager'.
*   **Smart Redirection**: Single login screen that automatically redirects users to their respective dashboards based on their role.

### Employee Features
*   **Apply for Leave**: Submit leave requests specifying the type (Sick, Casual, Vacation), start/end dates, and a reason.
*   **My Requests**: View a history of own leave requests with current status (Pending, Approved, Rejected) and manager comments.
*   **Cancel Requests**: Ability to cancel leave requests that are still pending.
*   **Dashboard**: View leave balances and summary statistics (Total requests, Approved, Pending).

### Manager Features
*   **Pending Requests**: View and manage leave requests waiting for approval.
*   **Approve/Reject**: Action requests with an optional comment for rejections.
*   **All Requests**: View a comprehensive list of all leave requests across the organization.
*   **Dashboard**: High-level overview of system stats (Total requests, Pending, Approved, Rejected).

### UI
*   **Modern Design**: Minimal, card-based layout for dashboards and forms.
*   **Responsive**: Clean navigation bar with role-specific links.
*   **User Friendly**: Simple and intuitive interface for easy navigation.

## Tech Stack

### Backend
*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Database**: MongoDB with Mongoose ODM
*   **Authentication**: JSON Web Tokens (JWT) & bcryptjs
*   **Utilities**: dotenv, cors

### Frontend
*   **Framework**: React (via Vite)
*   **Routing**: React Router
*   **State Management**: Zustand
*   **HTTP Client**: Axios
*   **Styling**: Plain CSS (custom card/table layout)

## Project Structure

```
/backend
  /config
    db.js
  /models
    User.js
    LeaveRequest.js
  /controllers
    authController.js
    employeeController.js
    managerController.js
    dashboardController.js
  /routes
    authRoutes.js
    employeeRoutes.js
    managerRoutes.js
    dashboardRoutes.js
  /middleware
    authMiddleware.js
  server.js

/frontend
  /src
    /api
      axiosConfig.js
    /store
      authStore.js
    /components
      Navbar.jsx
    /pages
      Login.jsx
      EmpDashboard.jsx
      ManagerDashboard.jsx
      ApplyLeave.jsx
      MyRequests.jsx
      PendingRequests.jsx
      AllRequests.jsx
    App.jsx
    main.jsx (or index.jsx)
    index.css
```

## Setup & Installation

### Backend
1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `/backend` directory with the following variables:
    ```env
    MONGO_URI=your-mongodb-connection-string
    JWT_SECRET=your-secret-key
    PORT=5000
    ```
4.  Start the server:
    ```bash
    npm run dev
    ```

### Frontend
1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open the URL shown in the terminal (usually `http://localhost:5173`) to view the application.

## Test Users & Usage

You can use the following default accounts to test the system:

**Employee Account:**
*   **Email**: `employee@test.com`
*   **Password**: `123456`

**Manager Account:**
*   **Email**: `manager@test.com`
*   **Password**: `123456`

**Suggested Testing Flow:**
1.  Log in as the **Employee**.
2.  View the dashboard stats.
3.  Go to "Apply Leave" and submit a few requests.
4.  Check "My Requests" to see them listed as 'Pending'.
5.  Log out and log in as the **Manager**.
6.  Go to "Pending Requests".
7.  Approve one request and reject another (add a comment).
8.  Check "All Requests" to see the updated statuses.
9.  Log back in as **Employee** to see the status changes and comments.

## API Endpoints

### Auth (`/api/auth`)
*   `POST /register`: Register a new user.
*   `POST /login`: Authenticate user and return JWT.

### Employee (`/api/employee`) - *Requires Employee Role*
*   `POST /apply`: Create a new leave request.
*   `GET /my-requests`: Get requests for the logged-in user.
*   `DELETE /:id`: Cancel a pending request.
*   `GET /balance`: Get leave balance.

### Manager (`/api/manager`) - *Requires Manager Role*
*   `GET /all`: Get all leave requests.
*   `GET /pending`: Get only pending requests.
*   `PUT /:id/approve`: Approve a request.
*   `PUT /:id/reject`: Reject a request (optional `managerComment`).

### Dashboards (`/api/dashboard`)
*   `GET /employee`: Get stats for employee dashboard.
*   `GET /manager`: Get stats for manager dashboard.

## Future Improvements
*   **Pagination & Search**: Implement pagination for large lists of requests and search functionality by name or date.
*   **Notifications**: Send email notifications to employees when their request status changes.
*   **Admin Panel**: Add a dedicated admin role to manage users (add/remove employees).
*   **Enhanced Validation**: Add checks for overlapping leave dates and weekend exclusions.

