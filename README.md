# E-Commerce Web Application

A full-stack shopping application built with HTML, CSS, JavaScript, Node.js, Express, MySQL2 and TiDB Cloud.

## Features
- Customer registration and login (bcrypt password hashing, JWT authentication)
- Product catalogue and product creation/deletion for admins
- Shopping cart stored in browser localStorage
- Checkout and order placement
- Customer order history
- Admin order listing and status updates
- Role-based API protection

## Requirements
- Node.js 18+
- TiDB Cloud Serverless cluster and database credentials

## 1. Database setup
In TiDB Cloud, create a database named `ecommerce_db`. Open its SQL Editor and run the complete contents of `backend/sql/schema.sql`.

Create a database user/password or use the cluster credentials. Keep the connection details private.

## 2. Backend setup
Open a terminal in `backend`:
```bash
npm install
```
Copy `.env.example` to `.env` and fill in your TiDB connection details and a long random JWT_SECRET.
Then run:
```bash
npm run dev
```
Backend runs at http://localhost:5000.

## 3. Frontend setup
Open `frontend/index.html` in a browser, or use VS Code Live Server.
The frontend expects the API at `http://localhost:5000/api`.
If the backend URL changes, edit `frontend/js/config.js`.

## 4. First admin
Register a normal account through the website. Then use the TiDB SQL Editor to promote that account:
```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```
Log out and log in again so the new role is included in your JWT.

## Important security notes
- Never upload `.env` or database credentials to GitHub.
- Change `JWT_SECRET` to a long random value.
- This starter uses a simple checkout flow without online payment processing. Orders are saved as `Pending`; no real money is charged.
- For production, add HTTPS, rate limiting, stronger validation, payment provider integration, and inventory locking.
