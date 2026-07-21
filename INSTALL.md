# Installation Guide

## 1. Prerequisites

- **Node.js** 20 or later  
  Verify with `node -v`

## 2. Obtain the Source Code

Download or clone the repository:
```bash
git clone <repository-url>
cd ceramics-studio-store
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Environment Setup

Copy the example environment file and adjust if needed:
```bash
cp .env.example .env
```
The only recognised variable is `NODE_ENV`. For development it can be left as is or set to `development`.

## 5. Database Setup

The project uses **SQLite** with **Prisma**. Apply the schema and seed data:
```bash
npx prisma db push --skip-generate --accept-data-loss
npm run seed
```

## 6. Run the Development Server

```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

## 7. Production Build

```bash
npm run build
npm start
```

## 8. Testing

No automated test suite is included.