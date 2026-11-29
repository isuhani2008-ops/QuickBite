# QuickBite – Campus Canteen Management System

A Full-Stack Web Development 3 Capstone Project

---

## A. Problem Statement

### 1. Introduction

In many educational institutions, students and staff purchase food from campus canteens during short breaks. Traditional canteen ordering methods often involve standing in long queues, manually placing orders, and waiting for food preparation.

These processes can lead to overcrowding, wasted time, order miscommunication, and difficulties in managing orders during busy hours.

QuickBite is designed to address these challenges by providing a digital platform through which customers can browse food items, place orders, and track their orders, while canteen staff can manage incoming orders efficiently.

### 2. Target Users

The application is designed for:

- **Students:** Browse the food menu, place food orders, and track order status.
- **Faculty and Staff:** Conveniently order food without waiting in long queues.
- **Administrators:** Manage staff accounts, monitor orders, and access operational information.
- **Chefs:** View incoming orders and update food preparation statuses.

### 3. Need for the Application

QuickBite aims to:

- Reduce waiting time and physical queues.
- Make food ordering convenient and accessible.
- Improve communication between customers and canteen staff.
- Organize order management through a centralized system.
- Provide administrators with better control over canteen operations.

---

## B. Solution & Technology Stack

### 1. Proposed Solution

QuickBite is a full-stack web application that digitizes the campus canteen ordering process.

Customers can explore available food items, add products to their cart, place orders, and view their order history.

The system provides separate staff authentication and role-based dashboards for administrators and chefs.

### 2. Features and Functionalities

#### Customer Features

- Customer registration and login.
- Secure password handling.
- Browse food items and categories.
- Search and explore the food menu.
- Add food items to the cart.
- Login verification before ordering.
- Place food orders.
- View personal order history.
- Track order status.

#### Admin Features

- Separate staff login.
- Admin dashboard.
- View customer orders.
- Monitor order statistics.
- Manage staff accounts.
- Create Admin and Chef accounts.
- Monitor payment information.
- View sales analytics and performance reports.
- Export order information.

#### Chef Features

- Separate staff authentication.
- View incoming customer orders.
- Access order information.
- Update food preparation and order statuses.
- Monitor order progress.

### 3. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Building the frontend user interface |
| Vite | Frontend development server and build tool |
| Tailwind CSS v4 | Styling and responsive design |
| JavaScript | Application functionality |
| Node.js | Backend runtime environment |
| Express.js | Creating RESTful APIs |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| JWT | Authentication and authorization |
| bcryptjs | Password hashing |
| React Router DOM | Frontend navigation |
| Git and GitHub | Version control and source code management |
| VS Code | Development environment |

### 4. How the Technologies Work Together

- React creates interactive pages and dashboards for customers and staff.
- Vite provides a fast frontend development environment.
- Tailwind CSS provides responsive styling.
- Node.js and Express handle backend operations and API requests.
- MongoDB Atlas stores customer, staff, and order information.
- Mongoose manages database models and operations.
- JWT verifies authenticated users and staff members.
- bcryptjs securely hashes passwords before storing them.

### 5. Application Architecture

The application follows a client-server architecture.

```text
             QUICKBITE APPLICATION
                      |
          -------------------------
          |                       |
     FRONTEND                  BACKEND
   React + Vite             Node.js + Express
          |                       |
          |      REST APIs         |
          |---------------------->|
                                  |
                           Authentication
                                  |
                          JWT Verification
                                  |
                             Mongoose
                                  |
                           MongoDB Atlas
                                  |
                    -----------------------
                    |          |          |
                  Users      Staff       Orders
```

---

## C. How to Run the Application

### 1. Prerequisites

Install the following software before running QuickBite:

- Node.js (LTS version recommended)
- npm (included with Node.js)
- Git
- Visual Studio Code or another code editor
- MongoDB Atlas account
- Modern web browser such as Google Chrome

### 2. Clone the Repository

Open a terminal and execute:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd QuickBite
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the actual GitHub repository URL.

### 3. Project Folder Structure

```text
QuickBite/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Offers.jsx
│   │   │   ├── FoodMenu.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── CustomerDashboard.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── StaffLogin.jsx
│   │   │   ├── StaffSignup.jsx
│   │   │   └── StaffDashboard.jsx
│   │   │
│   │   └── App.jsx
│   │
│   ├── index.html
│   └── package.json
│
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Staff.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   └── staffAuthRoutes.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── data/
│   │   └── menu.js
│   │
│   ├── scripts/
│   │   ├── createFirstAdmin.js
│   │   └── checkStaff.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

*Note: The structure above represents the current intended project organization. Update filenames if they differ in the final GitHub repository.*

### 4. Install Dependencies

Open two separate terminals.

**Terminal 1 – Frontend**

```bash
cd frontend
npm install
```

**Terminal 2 – Backend**

```bash
cd backend
npm install
```

### 5. Environment Variable Configuration

Create a `.env` file inside the backend directory.

Example:

```env
PORT=5000

MONGO_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_secure_jwt_secret

STAFF_ADMIN_NAME=Your Admin Name
STAFF_ADMIN_ID=QB-ADMIN-001
STAFF_ADMIN_EMAIL=your_admin_email@example.com
STAFF_ADMIN_PASSWORD=your_secure_admin_password
```

**Important:**

- Replace the example values with your actual configuration.
- Never upload your `.env` file to GitHub.
- Add `.env` to `.gitignore`.
- Never share database credentials or secret keys publicly.

### 6. MongoDB Atlas Database Setup

1. Create an account on MongoDB Atlas.
2. Create a MongoDB cluster.
3. Configure database network access.
4. Create a database user with appropriate permissions.
5. Copy the MongoDB connection string.
6. Add the connection string to `MONGO_URI` in the backend `.env` file.
7. Ensure that the backend can connect successfully to MongoDB Atlas.

The application uses MongoDB collections for storing customer information, staff accounts, and orders.

### 7. Create the First Admin Account

The first administrator account is created using the backend bootstrap script.

From the backend directory, execute:

```bash
node scripts/createFirstAdmin.js
```

Use the actual script filename if it differs in your repository.

### 8. Run the Backend

From the backend directory:

```bash
npm run dev
```

If a development script is not configured, use:

```bash
node server.js
```

Backend URL:

```text
http://localhost:5000
```

### 9. Run the Frontend

From the frontend directory:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### 10. Access the Application

| Application | URL |
|---|---|
| QuickBite Homepage | http://localhost:5173 |
| Customer Login | http://localhost:5173/login |
| Customer Signup | http://localhost:5173/signup |
| Staff Login | http://localhost:5173/staff-login |
| Staff Signup | http://localhost:5173/staff-signup |
| Staff Dashboard | http://localhost:5173/staff-dashboard |
| Backend Server | http://localhost:5000 |

---

## D. Actors / User Roles

QuickBite supports three main actors.

### 1. Customer

**Description:** A student, faculty member, or other campus customer who uses the platform to order food.

**Responsibilities and Permissions:**

- Register a customer account.
- Log in securely.
- Browse the food menu.
- Search for food items.
- Add food items to the cart.
- Place orders.
- View personal orders.
- Track order status.

**Access:** Customer authentication is required for protected ordering operations.

### 2. Admin

**Description:** The administrator manages staff accounts and supervises canteen operations.

**Responsibilities and Permissions:**

- Log in through the separate staff login system.
- Access the staff dashboard.
- View all customer orders.
- Monitor order and sales information.
- Create additional Admin accounts.
- Create Chef accounts.
- Monitor payment information.
- Export order information.
- View operational reports.

**Access:** Only authenticated staff accounts with the Admin role can access Admin-only operations.

### 3. Chef

**Description:** The chef is responsible for handling incoming food orders and updating their preparation progress.

**Responsibilities and Permissions:**

- Log in through the staff login system.
- View incoming customer orders.
- View order details.
- Update order preparation statuses.
- Monitor order progress.

**Access:** Only authenticated staff accounts with the Chef role can access Chef operations.

### Role-Based Access Control

| Functionality | Customer | Admin | Chef |
|---|---|---|---|
| Register customer account | Yes | No | No |
| Customer login | Yes | No | No |
| Staff login | No | Yes | Yes |
| Browse menu | Yes | As available | As available |
| Place orders | Yes | No | No |
| View personal orders | Yes | No | No |
| View all orders | No | Yes | Yes |
| Update order status | No | Yes | Yes |
| Create staff accounts | No | Yes | No |
| View sales reports | No | Yes | No |
| Export orders | No | Yes | No |

Staff authentication is kept separate from customer authentication. Staff authorization checks both the staff account type and the assigned role.

---

## E. Actor-Wise API Documentation

**Base URL:**

```text
http://localhost:5000/api
```

The following documentation describes the application's API routes. Request and response examples are illustrative and should be aligned with the final backend implementation.

### 1. Customer APIs

#### 1.1 Customer Registration

| Field | Details |
|---|---|
| Method | POST |
| Endpoint | `/api/auth/signup` |
| Purpose | Register a new customer |
| Authentication | Not required |

**Example Request:**

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "phone": "9876543210",
  "password": "ExamplePassword123"
}
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Customer registered successfully"
}
```

#### 1.2 Customer Login

| Field | Details |
|---|---|
| Method | POST |
| Endpoint | `/api/auth/login` |
| Purpose | Authenticate a customer |
| Authentication | Not required |

**Example Request:**

```json
{
  "email": "rahul@example.com",
  "password": "ExamplePassword123"
}
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "JWT_TOKEN",
  "user": {
    "name": "Rahul Sharma",
    "email": "rahul@example.com"
  }
}
```

#### 1.3 Place an Order

| Field | Details |
|---|---|
| Method | POST |
| Endpoint | `/api/orders` |
| Purpose | Create a new customer order |
| Authentication | Customer JWT required |

**Example Request:**

```json
{
  "items": [
    {
      "id": 1,
      "quantity": 2
    },
    {
      "id": 2,
      "quantity": 1
    }
  ],
  "paymentMethod": "COD"
}
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Order placed successfully",
  "data": {
    "status": "Pending"
  }
}
```

*The item identifier and payment fields must match the actual Order model and order route.*

#### 1.4 View My Orders

| Field | Details |
|---|---|
| Method | GET |
| Endpoint | `/api/orders/my-orders` |
| Purpose | Retrieve orders belonging to the logged-in customer |
| Authentication | Customer JWT required |

**Example Request:**

```http
GET /api/orders/my-orders
Authorization: Bearer CUSTOMER_JWT_TOKEN
```

**Expected Response:**

```json
{
  "success": true,
  "data": [
    {
      "status": "Pending"
    }
  ]
}
```

---

### 2. Admin APIs

Admin APIs use the staff authentication system.

#### 2.1 Admin Login

| Field | Details |
|---|---|
| Method | POST |
| Endpoint | `/api/staff-auth/login` |
| Purpose | Authenticate an Admin or other staff member |
| Authentication | Not required |

**Example Request:**

```json
{
  "staffId": "QB-ADMIN-001",
  "password": "ExamplePassword123"
}
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "STAFF_JWT_TOKEN"
}
```

#### 2.2 Create a Staff Account

| Field | Details |
|---|---|
| Method | POST |
| Endpoint | `/api/staff-auth/create` |
| Purpose | Create an Admin or Chef account |
| Authentication | Admin staff JWT required |

**Example Request:**

```json
{
  "name": "Amit Kumar",
  "staffId": "QB-CHEF-001",
  "email": "amit@example.com",
  "password": "ExamplePassword123",
  "role": "chef"
}
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Staff account created successfully"
}
```

#### 2.3 View All Orders

| Field | Details |
|---|---|
| Method | GET |
| Endpoint | `/api/orders` |
| Purpose | Retrieve all customer orders |
| Authentication | Admin or Chef staff JWT required |

**Example Request:**

```http
GET /api/orders
Authorization: Bearer STAFF_JWT_TOKEN
```

**Expected Response:**

```json
{
  "success": true,
  "data": [
    {
      "status": "Pending"
    },
    {
      "status": "Preparing"
    }
  ]
}
```

#### 2.4 Update Order Status

| Field | Details |
|---|---|
| Method | PATCH |
| Endpoint | `/api/orders/:id/status` |
| Purpose | Update the status of an order |
| Authentication | Admin or Chef staff JWT required |

**Example Request:**

```http
PATCH /api/orders/ORDER_ID/status
Authorization: Bearer STAFF_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "status": "Preparing"
}
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Order status updated successfully"
}
```

#### 2.5 View Staff Profile

| Field | Details |
|---|---|
| Method | GET |
| Endpoint | `/api/staff-auth/profile` |
| Purpose | Retrieve the authenticated staff member's profile |
| Authentication | Staff JWT required |

**Example Request:**

```http
GET /api/staff-auth/profile
Authorization: Bearer STAFF_JWT_TOKEN
```

**Expected Response:**

```json
{
  "success": true,
  "data": {
    "name": "Admin Name",
    "staffId": "QB-ADMIN-001",
    "role": "admin"
  }
}
```

---

### 3. Chef APIs

Chefs use the staff authentication system but have restricted permissions.

#### 3.1 Chef Registration

| Field | Details |
|---|---|
| Method | POST |
| Endpoint | `/api/staff-auth/signup` |
| Purpose | Register a Chef account |
| Authentication | Not required |
| Authorization | Public registration creates Chef accounts only |

**Example Request:**

```json
{
  "name": "Amit Kumar",
  "staffId": "QB-CHEF-001",
  "email": "amit@example.com",
  "password": "ExamplePassword123"
}
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Chef account registered successfully"
}
```

#### 3.2 Chef Login

| Field | Details |
|---|---|
| Method | POST |
| Endpoint | `/api/staff-auth/login` |
| Purpose | Authenticate a Chef |
| Authentication | Not required |

**Example Request:**

```json
{
  "staffId": "QB-CHEF-001",
  "password": "ExamplePassword123"
}
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Login successful",
  "token": "STAFF_JWT_TOKEN"
}
```

#### 3.3 View Incoming Orders

| Field | Details |
|---|---|
| Method | GET |
| Endpoint | `/api/orders` |
| Purpose | View all customer orders for preparation |
| Authentication | Chef staff JWT required |

**Example Request:**

```http
GET /api/orders
Authorization: Bearer STAFF_JWT_TOKEN
```

**Expected Response:**

```json
{
  "success": true,
  "data": [
    {
      "status": "Pending"
    }
  ]
}
```

#### 3.4 Update Order Preparation Status

| Field | Details |
|---|---|
| Method | PATCH |
| Endpoint | `/api/orders/:id/status` |
| Purpose | Update the preparation status of an order |
| Authentication | Chef staff JWT required |

**Example Request:**

```http
PATCH /api/orders/ORDER_ID/status
Authorization: Bearer STAFF_JWT_TOKEN
Content-Type: application/json
```

```json
{
  "status": "Preparing"
}
```

**Expected Response:**

```json
{
  "success": true,
  "message": "Order status updated successfully"
}
```

---

## Authentication and Security

QuickBite uses JSON Web Tokens (JWT) to protect authenticated API endpoints.

### Customer Authentication

- Customers log in using their registered credentials.
- The backend verifies the credentials.
- A customer JWT is generated after successful authentication.
- The frontend stores the customer token separately.

### Staff Authentication

- Admins and Chefs use a separate staff login system.
- Staff passwords are hashed using bcryptjs.
- The backend generates staff JWTs containing staff account information and role.
- Staff routes verify the staff account type and assigned role.

### Password Security

Passwords are hashed before being saved in MongoDB. Plain-text passwords should never be stored in the database.

### Authorization

The backend uses authentication middleware and role-based authorization to prevent unauthorized access to protected operations.

---

## Conclusion

QuickBite is a full-stack campus canteen management application designed to improve the food ordering experience for students and staff while simplifying canteen operations.

By integrating React, Node.js, Express, MongoDB Atlas, and JWT authentication, the application demonstrates practical implementation of frontend development, backend API development, database integration, authentication, authorization, and role-based access control.

The project provides a foundation for a more efficient, organized, and user-friendly digital canteen ordering system.

---

## Future Enhancements

Possible future improvements include:

- Online payment gateway integration.
- Real-time order status notifications.
- QR-code-based order collection.
- Advanced inventory management.
- More detailed sales reports.
- Customer feedback and ratings.
- Mobile application support.

---

**Project Name:** QuickBite  
**Project Type:** Full-Stack Web Application  
**Course:** Web Development 3 – Capstone Project  
**Frontend:** React + Vite  
**Backend:** Node.js + Express.js  
**Database:** MongoDB Atlas  
