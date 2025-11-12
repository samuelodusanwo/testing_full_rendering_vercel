# Backend Server

A Node.js/Express backend API server with MongoDB integration.

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas URI)
- npm or yarn

### Project Structure
```bash
backend/
├── models/          # MongoDB models & schemas
├── routes/          # API route definitions
├── controllers/     # Business logic
├── config/          # DB configuration
├── middleware/      # Custom middleware
├── utils/           # Helper functions
└── server.js        # App entry point
```

## Installation

1. **Clone and navigate to the backend directory:**
   ```bash
   cd backend
2. **Install dependencies:**
    ```bash
    npm install
3. **Set up environment variables:**
   ```bash
   cp .env.example env

4. **Start the server:**
   ```bash
   # Development mode with auto-restart
    npm run dev