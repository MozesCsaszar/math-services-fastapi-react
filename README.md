# MathApp FastAPI

A FastAPI application providing math-related APIs (power, fibonacci, etc).

## Requirements
- Python 3.12+
- (Recommended) Virtual environment

## Setup & Run

1. **Clone the repository** (if not already):
   ```sh
   git clone <your-repo-url>
   cd <repo-folder>
   ```

2. **Create and activate a virtual environment:**
   ```sh
   python -m venv .venv
   # On Windows PowerShell:
   .\.venv\Scripts\Activate.ps1
   # On Windows CMD:
   .\.venv\Scripts\activate.bat
   # On Unix/Mac:
   source .venv/bin/activate
   ```

3. **Install dependencies:**
   ```sh
   pip install -r mathapp/requirements.txt
   pip install httpx  # For testing
   ```

4. **Run the application:**
   ```sh
   uvicorn app.main:app --reload --app-dir mathapp
   ```
   The API will be available at http://127.0.0.1:8000

5. **Run tests:**
   ```sh
   $env:PYTHONPATH="mathapp"; pytest mathapp/tests
   ```

## API Endpoints
- `/api/v1/power?base=2&exponent=3` — Returns 8
- `/api/v1/fibonacci?n=7` — Returns 13

---

**Docker:**

1. Build the image:
   ```sh
   docker build -t mathapp .
   ```
2. Run the container:
   ```sh
   docker run -p 80:80 mathapp
   ```
