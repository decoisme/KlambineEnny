# Panduan Setup Website Penyewaan Baju Adat

## Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- npm atau yarn
- Git

## Step 1: Setup Backend

### 1.1 Inisialisasi Project Backend
```bash
mkdir baju-adat-rental
cd baju-adat-rental
mkdir backend
cd backend
npm init -y
```

### 1.2 Install Dependencies Backend
```bash
# Core dependencies
npm install express cors dotenv
npm install @prisma/client bcryptjs jsonwebtoken
npm install multer cloudinary
npm install nodemailer
npm install midtrans-client
npm install zod express-validator

# Dev dependencies
npm install -D typescript @types/node @types/express
npm install -D @types/bcryptjs @types/jsonwebtoken
npm install -D @types/multer @types/nodemailer
npm install -D ts-node-dev prisma
npm install -D @types/cors
```

### 1.3 Setup TypeScript
```bash
npx tsc --init
```

### 1.4 Setup Prisma
```bash
npx prisma init
```

### 1.5 Konfigurasi Environment Variables
Buat file `.env` di folder backend:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/baju_adat_db"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this"
JWT_EXPIRES_IN="7d"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Midtrans
MIDTRANS_SERVER_KEY="your-midtrans-server-key"
MIDTRANS_CLIENT_KEY="your-midtrans-client-key"
MIDTRANS_IS_PRODUCTION=false

# Email (Gmail)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"

# WhatsApp (Twilio)
TWILIO_ACCOUNT_SID="your-account-sid"
TWILIO_AUTH_TOKEN="your-auth-token"
TWILIO_WHATSAPP_NUMBER="whatsapp:+14155238886"

# Server
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
```

## Step 2: Setup Frontend

### 2.1 Inisialisasi Project Frontend
```bash
cd ..
npx create-next-app@latest frontend --typescript --tailwind --app
cd frontend
```

### 2.2 Install Dependencies Frontend
```bash
# UI & Styling
npm install tailwindcss-animate class-variance-authority clsx tailwind-merge
npm install lucide-react
npm install framer-motion
npm install swiper

# Form & Validation
npm install react-hook-form @hookform/resolvers zod

# State Management
npm install zustand

# HTTP Client
npm install axios

# UI Components (Shadcn)
npx shadcn-ui@latest init

# Install Shadcn components
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add select
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add calendar
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add table
npx shadcn-ui@latest add alert

# Date handling
npm install date-fns

# Maps
npm install @vis.gl/react-google-maps

# Payment
npm install @midtrans/snap-js
```

### 2.3 Konfigurasi Environment Variables Frontend
Buat file `.env.local` di folder frontend:
```env
NEXT_PUBLIC_API_URL="http://localhost:5000/api"
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY="your-midtrans-client-key"
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your-google-maps-api-key"
```

## Step 3: Database Setup

### 3.1 Jalankan Prisma Migration
```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

### 3.2 Seed Database (Optional)
```bash
npx prisma db seed
```

## Step 4: Menjalankan Aplikasi

### 4.1 Jalankan Backend
```bash
cd backend
npm run dev
```
Backend akan berjalan di `http://localhost:5000`

### 4.2 Jalankan Frontend
```bash
cd frontend
npm run dev
```
Frontend akan berjalan di `http://localhost:3000`

## Step 5: Testing

### 5.1 Test API Endpoints
Gunakan Postman atau Thunder Client untuk test endpoints:
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/products`
- POST `/api/bookings`

### 5.2 Test Frontend
Buka browser dan akses `http://localhost:3000`

## Struktur Database

### Tables:
1. **users** - Data pengguna (customer & admin)
2. **products** - Katalog pakaian adat
3. **categories** - Kategori pakaian
4. **regions** - Daerah asal pakaian adat
5. **sizes** - Ukuran pakaian
6. **product_images** - Foto produk
7. **bookings** - Data pemesanan
8. **payments** - Data pembayaran
9. **reviews** - Ulasan pelanggan
10. **notifications** - Notifikasi sistem
11. **memberships** - Data membership

## Deployment

### Backend (Railway/Heroku/VPS)
1. Setup PostgreSQL database
2. Set environment variables
3. Deploy backend code
4. Run migrations

### Frontend (Vercel/Netlify)
1. Connect GitHub repository
2. Set environment variables
3. Deploy

## Troubleshooting

### Database Connection Error
- Pastikan PostgreSQL berjalan
- Cek DATABASE_URL di .env
- Test koneksi: `npx prisma db pull`

### CORS Error
- Pastikan FRONTEND_URL di backend .env benar
- Cek konfigurasi CORS di backend

### Upload Image Error
- Cek kredensial Cloudinary
- Pastikan folder upload ada

## Next Steps

1. Implementasi fitur-fitur sesuai prioritas
2. Testing menyeluruh
3. Optimasi performa
4. Security audit
5. Deploy ke production
