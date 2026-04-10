# MongoApp - Full-Stack User Management

A complete Node.js, Express, and MongoDB project demonstrating a full authentication and user management system. Features include premium glassmorphism UI, secure sessions, password hashing, and full CRUD capabilities.

## Features

- **Authentication**: Signup and Login with secure password hashing (`bcryptjs`).
- **Database**: MongoDB integration via `mongoose`.
- **Sessions**: Secure session tracking and automatic logouts.
- **CRUD Operations**: Full User Management interface allowing admins to list, edit, and delete users from the MongoDB database.
- **Dynamic Dashboard**: Personalized welcome and live database statistics.

## Setup Instructions

1. **Install Dependencies**
   Open terminal in this folder and run:
   ```bash
   npm install
   ```

2. **MongoDB Requirement**
   Ensure **MongoDB Community Server** is installed and running locally on port `27017`.

3. **Environment Setup**
   A `.env` file is already provided. By default it uses `mongodb://127.0.0.1:27017/user_management_db`.

4. **Run the Project**
   ```bash
   node server.js
   ```

5. **Access the App**
   Open your browser and navigate to:
   [http://localhost:5000](http://localhost:5000)

## Folder Structure

- `/public`: Frontend HTML, CSS (Premium UI), and Client-Side JS (Fetch API).
- `/backend/server.js`: Main Express App configuration.
- `/config/db.js`: MongoDB connection logic.
- `/models/User.js`: Mongoose Schema for user data.
- `/routes`: REST API endpoints for auth and user operations.

## Database Operations Implemented (Assignment Checklist)

✅ **Create Database/Collection**: Auto-created upon first sign-up.
✅ **Insert Documents**: Handled in `/api/auth/signup`.
✅ **Read Documents**: Handled in Login and the Dashboard User Table.
✅ **Update Documents**: Dynamic edit modal updates a user's data (Name, Email, or Password).
✅ **Delete Documents**: Handled via 'Delete' button in User Table.
✅ **Manage Edge Cases**: Duplicate email registration blocked, missing fields validated.

---
*Created for backend assignment submission.*
