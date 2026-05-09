# ⚡ Quick Start Guide

Panduan cepat untuk menjalankan project dalam 5 menit!

## 📋 Prerequisites

Pastikan sudah terinstall:
- ✅ Node.js 18+ ([Download](https://nodejs.org))
- ✅ PostgreSQL 14+ ([Download](https://www.postgresql.org/download/))
- ✅ Git ([Download](https://git-scm.com/downloads))

## 🚀 Setup dalam 5 Langkah

### 1️⃣ Clone & Install

```bash
# Clone repository
git clone <repository-url>
cd baju-adat-rental

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2️⃣ Setup Database

```bash
# Buat database PostgreSQL
# Buka PostgreSQL command line atau pgAdmin
createdb baju_adat_db

# Atau menggunakan psql:
psql -U postgres
CREATE DATABASE baju_adat_db;
\q
```

### 3️⃣ Configure Environment

**Backend (.env):**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` - minimal yang harus diisi:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/baju_adat_db"
JWT_SECRET="your-secret-key-change-this"
PORT=5000
FRONTEND_URL="http://localhost:3000"
```

**Frontend (.env.local):**
```bash
cd ../frontend
cp .env.example .env.local
```

Edit `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL="http://localhost:5000/api"
```

### 4️⃣ Setup Database Schema

```bash
cd backend

# Generate Prisma Client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed database (optional - untuk data dummy)
npm run prisma:seed
```

### 5️⃣ Run Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
✅ Backend running at: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Frontend running at: http://localhost:3000

## 🎉 Done!

Buka browser dan akses:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/health

### Default Admin Account (jika sudah seed):
```
Email: admin@bajuadat.com
Password: admin123
```

---

## 🔧 Troubleshooting

### ❌ Database Connection Error

**Problem:** `Error: Can't reach database server`

**Solution:**
```bash
# Check PostgreSQL status
# Windows: Services > PostgreSQL > Start

# Test connection
psql -U postgres -d baju_adat_db
```

### ❌ Port Already in Use

**Problem:** `Error: Port 5000 is already in use`

**Solution:**
```bash
# Option 1: Kill process
npx kill-port 5000

# Option 2: Change port in backend/.env
PORT=5001
```

### ❌ Prisma Client Error

**Problem:** `@prisma/client did not initialize yet`

**Solution:**
```bash
cd backend
npx prisma generate
```

### ❌ Module Not Found

**Problem:** `Cannot find module 'xyz'`

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### ❌ CORS Error

**Problem:** `Access to fetch blocked by CORS policy`

**Solution:**
Check `backend/.env`:
```env
FRONTEND_URL="http://localhost:3000"
```

---

## 📦 Optional: Setup dengan Docker

Jika ingin menggunakan Docker untuk PostgreSQL:

```bash
# Run PostgreSQL container
docker run --name postgres-baju-adat \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=baju_adat_db \
  -p 5432:5432 \
  -d postgres:14

# Update DATABASE_URL di .env
DATABASE_URL="postgresql://postgres:password@localhost:5432/baju_adat_db"
```

---

## 🧪 Test API

### Test dengan cURL:

```bash
# Health check
curl http://localhost:5000/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "fullName": "Test User",
    "phone": "081234567890"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get products
curl http://localhost:5000/api/products
```

### Test dengan Postman/Thunder Client:

1. Import collection dari `postman_collection.json` (jika ada)
2. Atau buat request manual sesuai [API_DOCS.md](./API_DOCS.md)

---

## 📱 Access Points

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:3000 | Main website |
| Backend API | http://localhost:5000 | REST API |
| Prisma Studio | http://localhost:5555 | Database GUI |
| API Health | http://localhost:5000/health | Health check |

### Open Prisma Studio:
```bash
cd backend
npx prisma studio
```

---

## 🎯 Next Steps

1. ✅ Explore the website at http://localhost:3000
2. ✅ Login as admin (if seeded)
3. ✅ Check API documentation in [API_DOCS.md](./API_DOCS.md)
4. ✅ Read implementation guide in [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
5. ✅ Start implementing features!

---

## 📚 Useful Commands

### Backend:
```bash
# Development
npm run dev

# Build
npm run build

# Start production
npm start

# Prisma commands
npx prisma studio          # Open database GUI
npx prisma migrate dev     # Create migration
npx prisma generate        # Generate client
npx prisma db seed         # Seed database
```

### Frontend:
```bash
# Development
npm run dev

# Build
npm run build

# Start production
npm start

# Lint
npm run lint
```

---

## 🆘 Need Help?

- 📖 Read [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed setup
- 📖 Read [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md) for implementation
- 📖 Read [API_DOCS.md](./API_DOCS.md) for API reference
- 🐛 Check [GitHub Issues](https://github.com/your-repo/issues)
- 💬 Contact: support@bajuadat.com

---

**Happy Coding! 🚀**
