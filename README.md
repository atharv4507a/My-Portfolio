# Atharv Manik Pawar — 3D MERN Developer Portfolio

A public-facing personal developer portfolio built with the **MERN Stack** (`MongoDB`, `Express.js`, `React.js`, `Node.js`), **Three.js / React Three Fiber**, **Framer Motion**, **GSAP**, and **Tailwind CSS**.

## Project Structure

- `frontend/` — React + Vite + Tailwind CSS + Three.js/R3F + Framer Motion + GSAP
- `backend/` — Node.js + Express.js + Mongoose + PDFKit API (`backend/uploads/` for photo & resume PDF)

## Prerequisites

- Node.js 18+
- MongoDB running locally at `mongodb://127.0.0.1:27017/portfolio` (or configure `backend/.env`)

## Environment Configuration

Copy `backend/.env.example` to `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/portfolio
CLIENT_URL=http://localhost:5173
```

## Running Locally

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
npm run dev
```

- Portfolio Website: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`
