# ADMIN_DASHBOARD_TBI

This project is a Next.js-based ERP SaaS Admin Dashboard built to manage and integrate multiple business operations efficiently. It provides a modular, API-driven structure with Redux for state management, supporting real-time data handling, authentication, and dashboard management.

## Overview

ADMIN_DASHBOARD_TBI is part of a larger SaaS platform designed to streamline administrative workflows through an ERP-style dashboard.  
It integrates multiple backend APIs, supports WebSocket connections for live updates, and follows a scalable architecture to accommodate future modules and microservices.

## Tech Stack

- Next.js – React-based full-stack framework  
- React.js – Component-based UI library  
- Redux – Centralized state management  
- Axios – API calls and HTTP requests  
- Tailwind CSS – Styling and responsiveness  
- WebSockets – Real-time data updates  
- JWT – Authentication handling  
- React Toastify – Notifications and alerts  
- dotenv – Environment configuration  

## Features

- Modular ERP-style admin dashboard  
- JWT-based authentication and secure API integration  
- Centralized state management using Redux (Actions & Reducers)  
- WebSocket support for real-time event updates  
- Custom reusable hooks for cleaner logic  
- File and image upload using FormData  
- Dynamic UI components with Tailwind CSS  
- API endpoints integrated through a unified service layer  
- Scalable and maintainable code structure  

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/Prasannam23/TBI-Proof-of-work-frontend-.git
cd ADMIN_DASHBOARD_TBI
2. Install dependencies
bash
Copy code
npm install
3. Configure environment variables
Create a .env file in the root directory and add:

ini
Copy code
NEXT_PUBLIC_API_URL=https://your-backend-api.com
NEXT_PUBLIC_JWT_SECRET=your_jwt_secret
4. Run the development server
bash
Copy code
npm run dev
Now visit http://localhost:3000 in your browser.

5. Build for production
bash
Copy code
npm run build
npm start
Redux Architecture
Action Example:

js
Copy code
export const fetchUsers = () => async (dispatch) => {
  try {
    dispatch({ type: "FETCH_USERS_REQUEST" });
    const response = await axios.get("/api/v1/users");
    dispatch({ type: "FETCH_USERS_SUCCESS", payload: response.data });
  } catch (error) {
    dispatch({ type: "FETCH_USERS_FAIL", payload: error.message });
  }
};
Reducer Example:

js
Copy code
const initialState = { users: [], loading: false };

export const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_USERS_REQUEST":
      return { ...state, loading: true };
    case "FETCH_USERS_SUCCESS":
      return { ...state, loading: false, users: action.payload };
    case "FETCH_USERS_FAIL":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};
Development Notes
The Redux store is divided into separate action and reducer modules for scalability.

The project uses environment variables to manage API URLs and secrets.

Code formatting follows Prettier rules for consistency.

WebSocket actions are handled separately for real-time event-driven updates.

Deployment
You can deploy this project to:

Vercel (Recommended for Next.js)

Netlify

Docker-based deployment

Any Node.js-compatible cloud platform

Example:

bash
Copy code
vercel --prod
Future Enhancements
Real-time notification panel

Role-based access control (RBAC)

Dark mode and theme customization

Analytics and reporting dashboards

Offline mode with caching support