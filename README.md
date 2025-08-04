# Math Operations Web App

A full-stack web application for performing and logging math operations (Fibonacci, Exponential, Factorial) with real-time API access history.

## Tech Stack

- **Frontend:** React (JavaScript)
- **Backend:** FastAPI (Python)
- **Database:** SQLite (for request/history logging)
- **WebSocket:** Real-time updates for API history
- **Styling:** Custom CSS (black, red, orange theme)

## Features

- Calculate Fibonacci, Exponential, and Factorial values
- Centralized result display and last operation
- API access history with pagination and real-time updates, with automatic reconnection to websocket
- Adaptive frontend design with respect to screen width changes

## Local Setup Instructions

### Prerequisites

- Python 3.8+
- Node.js & npm

### Backend Setup

1. Navigate to the backend directory:
   ```sh
   cd backend
   ```
2. (Optional) Create and activate a virtual environment:
   ```sh
   python -m venv .venv
   # On Windows:
   .venv\Scripts\activate
   # On Unix/macOS:
   source .venv/bin/activate
   ```
3. Install dependencies:
   ```sh
   pip install -r requirements.txt
   ```
4. Start the FastAPI server:
   ```sh
   uvicorn app.main:app --reload
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```sh
   cd frontend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the React development server:
   ```sh
   npm start
   ```

### Usage

- Open your browser at [http://localhost:3000](http://localhost:3000) to use the app.
- The backend API runs at [http://localhost:8000](http://localhost:8000).
- Ensure both frontend and backend are running for full functionality.

---

For any issues, please check the backend and frontend logs for errors.
