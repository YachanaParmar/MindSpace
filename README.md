# MindSpace — Mental Wellness Assessment Platform

MindSpace is a full-stack mental wellness assessment platform designed to help users reflect on their emotional wellbeing, stress levels, sleep habits, social relationships, and general mental health.

The platform provides structured assessments, category-wise scoring, visual insights, personalized wellness recommendations, and an administrative dashboard.

## Features

- **User Authentication:** Secure registration and login using JWT authentication and bcrypt password hashing.
- **User Onboarding:** Collects basic profile information, including age group and optional details.
- **Wellness Assessment:** 25 questions across five assessment categories, with a guided question-by-question experience.
- **Assessment Results:** Displays an overall wellbeing score, category-wise scores, and result classifications.
- **Visual Analytics:** Charts and progress indicators for understanding assessment results.
- **Wellness Recommendations:** General recommendations based on assessment scores.
- **Assessment History:** Users can review previous assessment submissions.
- **Admin Dashboard:** Displays platform statistics, registered users, and recent assessment activity.
- **Role-Based Access:** Protected administrative routes and APIs.

## Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Integration | Axios |
| Charts | Recharts |
| Icons | Lucide React |

## Assessment Categories

1. Emotional Well-being
2. Stress & Anxiety
3. Sleep & Lifestyle
4. Social & Personal Life
5. General Mental Health

Each category contains five questions. Assessment responses are evaluated using a scoring system that produces normalized scores from 0 to 100.

## Project Structure

```text
MindSpace/
├── client/
│   └── src/
│       ├── pages/
│       │   ├── AdminDashboard.jsx
│       │   ├── Assessment.jsx
│       │   ├── Dashboard.jsx
│       │   ├── Onboarding.jsx
│       │   └── Results.jsx
│       ├── services/
│       │   └── api.js
│       ├── App.jsx
│       └── App.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YachanaParmar/MindSpace.git
cd MindSpace
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd MindSpace/server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

Never commit environment files or expose database credentials and secret keys.

### 5. Start the backend

From the `server` directory:

```bash
npm run dev
```

### 6. Start the frontend

From the `client` directory:

```bash
npm run dev
```

Open the local frontend URL provided by Vite, usually:

`http://localhost:5173`

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| PUT | `/api/profile` | Update user profile |
| POST | `/api/assessments` | Submit an assessment |
| GET | `/api/assessments` | Retrieve assessment history |
| GET | `/api/admin/dashboard` | Retrieve admin dashboard data |

Protected endpoints require authentication. The admin dashboard additionally requires administrator privileges.

## Security

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Role-based administrative authorization.
- Environment variables for sensitive configuration.

## Important Disclaimer

MindSpace is an educational and informational wellness assessment platform. Its scores and recommendations are not medical diagnoses or substitutes for professional mental health advice.

## Author

**Yachana Parmar**

GitHub: [YachanaParmar](https://github.com/YachanaParmar)

---

Built with React, Node.js, Express, and MongoDB.