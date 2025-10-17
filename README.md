# Laptop Inventory — SQL Console

This small project provides a Node/Express backend that can run SQL queries against a local MySQL database and a simple frontend web UI to enter queries and view results.

Quick start

1. Backend

   Open a terminal in `backend/` and install dependencies (already done in this workspace):

   ```powershell
   cd backend
   npm install
   npm start
   ```

   By default `backend/db.js` uses the MySQL password `Mf1awot3fiC!`. To override, set the environment variable `MYSQL_PASSWORD`.

   Ensure you have a MySQL server running and a database named `laptopdb`.

2. Frontend

   Open `frontend/index.html` in your browser (or serve it with a simple static server). The UI sends POST requests to `http://localhost:5000/api/query`.

Security note

This project allows sending arbitrary SQL queries to the server (with a simple blacklist). Don't expose this to the public internet. It's intended for local development only.

Start + optional import (Windows)

From `backend/` you can run a helper that prompts for your MySQL password and optionally imports the CSV before starting the server:

```powershell
cd backend
npm run start:pw
```

The script will:
- ask for the MySQL password (secure input)
- ask whether to import `data/laptop_data_raw.csv` into a `laptops` table
- run the import if you agree, then start the server and serve the frontend at http://localhost:5000/

If you prefer not to import, answer 'N' and the server will start without changing the database.
# Laptop Inventory — Local SQL Console

This workspace contains a minimal backend (Node/Express) that exposes a simple SQL console endpoint and a lightweight frontend to send queries and view results.

Backend (b/backend)
- Edit `db.js` and set your MySQL `user` and `password` and ensure the `laptopdb` database exists.
- Install dependencies and run:

  npm install
  node server.js

Frontend (b/frontend)
- Open `index.html` in a browser (or serve it with a static server).
- The frontend POSTs SQL to `http://localhost:5000/api/query`.

Security
- This setup is intentionally simple for local development. Do NOT expose this server to the public. The backend includes a small filter to block DROP/CREATE/ALTER/TRUNCATE but it is not a full security layer.
