# ShopSathi

ShopSathi is a hyperlocal multi-vendor e-commerce and business management platform designed for small retailers. The project enables customers to discover local sellers and products, while sellers manage inventory and orders through a unified platform.

## Technology Stack

### Frontend
- React
- TypeScript
- Vite
- React Router

### Backend
- Python
- FastAPI
- SQLAlchemy
- Pydantic
- PostgreSQL
- Uvicorn

## Planned Modules

- Authentication
- Customers
- Sellers
- Products
- Inventory
- Cart
- Orders
- Payments
- Reviews
- Recommendations

## Project Structure

```text
ShopSathi/
├── frontend/                 # React + TypeScript application
├── backend/                  # FastAPI application
├── database/                 # Database and migration support files
├── docs/                     # Project documentation
├── tests/                    # Cross-project test files
├── .gitignore                # Repository-wide ignored files
└── README.md
```

Each application component is organised so that features can be developed independently.

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer
- Python 3.11 or newer
- PostgreSQL 14 or newer

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The default development URL is `http://localhost:5173`.

## Backend Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

On Windows, activate the virtual environment with:

```powershell
.venv\Scripts\activate
```

The API documentation is available at:

- Swagger UI: `http://localhost:8000/docs`
- Re-OpenAPI JSON: `http://localhost:8000/openapi.json`
- Health check: `http://localhost:8000/api/v1/health`

## Database Setup

Create a PostgreSQL database and update `backend/.env`:

```env
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=shopsathi
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
```

SQLAlchemy builds the database URL from these environment variables. An example configuration is provided in `backend/.env.example`.

## Development Checks

```bash
cd frontend && npm install && npm run build
cd ../backend && pip install -r requirements.txt && python -m compileall app
```

## Scope

This repository currently contains a clean initial scaffold. Domain models, authentication workflows, API endpoints, database migrations, and UI implementations are intentionally not included yet.
