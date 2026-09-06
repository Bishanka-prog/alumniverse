# Alumniverse

MERN stack application — **MongoDB**, **Express**, **React**, **Node.js**.

Use this guide to set up the project on your machine after cloning or downloading it.

---

## Prerequisites

Install these before you start:

| Tool | Version | Download |
|------|---------|----------|
| **Node.js** | v18 or higher | [nodejs.org](https://nodejs.org/) |
| **npm** | Comes with Node.js | — |
| **MongoDB** | Local or Atlas | [mongodb.com](https://www.mongodb.com/try/download/community) |

Check installations:

```bash
node -v
npm -v
```

---

## Quick Setup (5 steps)

### 1. Get the project

```bash
# If using Git
git clone <repository-url>
cd alumniverse

# Or unzip the folder and open terminal inside alumniverse/
```

### 2. Install dependencies

Run from the **project root** (`alumniverse/`):

```bash
npm run install:all
```

This installs packages for the root, server, and client.

### 3. Configure environment

Copy the example env file for the server:

**Windows (PowerShell):**
```powershell
Copy-Item server\.env.example server\.env
```

**Mac / Linux:**
```bash
cp server/.env.example server/.env
```

Edit `server/.env` if needed:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/alumniverse
NODE_ENV=development
```

**MongoDB Atlas (cloud):** replace `MONGODB_URI` with your Atlas connection string.

### 4. Start MongoDB

- **Local:** make sure MongoDB is running on your machine.
- **Atlas:** no local install needed — use your Atlas URI in `.env`.

### 5. Run the app

From the project root:

```bash
npm run dev
```

| App | URL |
|-----|-----|
| Frontend (React) | http://localhost:3000 |
| Backend (API) | http://localhost:5000 |
| Health check | http://localhost:5000/api/health |

---

## Commands

Run all commands from the **project root** unless noted.

| Command | Description |
|---------|-------------|
| `npm run install:all` | Install all dependencies (first-time setup) |
| `npm run dev` | Start frontend + backend together |
| `npm run server` | Start backend only (port 5000) |
| `npm run client` | Start frontend only (port 3000) |
| `npm run build` | Build React app for production |

---

## Project Structure

```
alumniverse/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/                 # Express backend
│   ├── config/
│   │   └── db.js           # MongoDB connection
│   ├── routes/
│   │   └── api.js          # API routes
│   ├── .env                # Your local config (do not commit)
│   ├── .env.example        # Template for .env
│   └── index.js            # Server entry point
├── package.json            # Root scripts
└── README.md               # This file
```

---

## Troubleshooting

**`MongoDB connection error`**
- Start local MongoDB, or
- Check `MONGODB_URI` in `server/.env`

**`Port already in use`**
- Change `PORT` in `server/.env`, or
- Stop the process using port 3000 or 5000

**`npm run install:all` fails**
- Use Node.js v18+
- Delete `node_modules` folders and run `npm run install:all` again

**API not connecting from React**
- Run `npm run dev` (both client and server)
- Backend must be on port 5000 (Vite proxies `/api` to it)

---

## Tech Stack

- **MongoDB** + Mongoose
- **Express.js**
- **React** + Vite
- **Node.js** (ES modules)

---

## Need help?

Open an issue or contact the project owner.
