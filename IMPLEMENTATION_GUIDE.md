# Panduan Implementasi Website Penyewaan Baju Adat

Dokumen ini berisi panduan step-by-step untuk mengimplementasikan semua fitur website.

## 📋 Checklist Implementasi

### Phase 1: Setup & Foundation ✅
- [x] Setup project structure
- [x] Database schema design
- [x] Backend configuration
- [x] Frontend configuration
- [x] Authentication system
- [ ] Middleware & error handling
- [ ] File upload configuration

### Phase 2: Core Features
#### Products & Catalog
- [ ] Product CRUD (Admin)
- [ ] Image upload & management
- [ ] Product listing with filters
- [ ] Product detail page
- [ ] Search functionality
- [ ] Size chart component
- [ ] Availability checker

#### Booking System
- [ ] Booking form with date picker
- [ ] Availability calendar
- [ ] Price calculation
- [ ] Booking confirmation
- [ ] Booking management (User)
- [ ] Booking management (Admin)

#### Payment System
- [ ] Midtrans integration
- [ ] Payment proof upload
- [ ] Payment verification (Admin)
- [ ] Payment status tracking
- [ ] Refund handling

### Phase 3: Enhanced Features
- [ ] Review & rating system
- [ ] Email notifications
- [ ] WhatsApp notifications
- [ ] Notification center
- [ ] Membership system
- [ ] Late fee calculation
- [ ] Return management

### Phase 4: Admin Dashboard
- [ ] Dashboard statistics
- [ ] Revenue charts
- [ ] Product management
- [ ] Stock management
- [ ] Booking management
- [ ] User management
- [ ] Reports & analytics

### Phase 5: Additional Features
- [ ] FAQ management
- [ ] Contact form
- [ ] Google Maps integration
- [ ] Live chat / WhatsApp button
- [ ] Size recommendation AI
- [ ] Multi-language support
- [ ] SEO optimization

---

## 🔧 Implementasi Detail

### 1. Setup Database

#### 1.1 Install PostgreSQL
```bash
# Windows (menggunakan installer)
# Download dari: https://www.postgresql.org/download/windows/

# Atau menggunakan Docker
docker run --name postgres-baju-adat -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres:14
```

#### 1.2 Create Database
```sql
CREATE DATABASE baju_adat_db;
```

#### 1.3 Run Migrations
```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

#### 1.4 Seed Database (Optional)
Buat file `backend/prisma/seed.ts`:
```typescript
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.create({
    data: {
      email: 'admin@bajuadat.com',
      password: hashedPassword,
      fullName: 'Admin',
      phone: '081234567890',
      role: 'ADMIN',
      isActive: true,
      emailVerified: true
    }
  });

  // Create regions
  const regions = await Promise.all([
    prisma.region.create({
      data: {
        name: 'Jawa Barat',
        description: 'Pakaian adat dari Jawa Barat'
      }
    }),
    prisma.region.create({
      data: {
        name: 'Jawa Tengah',
        description: 'Pakaian adat dari Jawa Tengah'
      }
    }),
    prisma.region.create({
      data: {
        name: 'Bali',
        description: 'Pakaian adat dari Bali'
      }
    })
  ]);

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Pakaian Pengantin',
        description: 'Pakaian adat untuk acara pernikahan'
      }
    }),
    prisma.category.create({
      data: {
        name: 'Pakaian Tari',
        description: 'Pakaian untuk pertunjukan tari tradisional'
      }
    })
  ]);

  // Create sizes
  const sizes = await Promise.all([
    prisma.size.create({
      data: { name: 'S', chest: 80, waist: 65, hips: 85, height: 155 }
    }),
    prisma.size.create({
      data: { name: 'M', chest: 90, waist: 75, hips: 95, height: 165 }
    }),
    prisma.size.create({
      data: { name: 'L', chest: 100, waist: 85, hips: 105, height: 175 }
    }),
    prisma.size.create({
      data: { name: 'XL', chest: 110, waist: 95, hips: 115, height: 180 }
    })
  ]);

  console.log('Seed completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Run seed:
```bash
npm run prisma:seed
```

---

### 2. Implementasi Product Management

#### 2.1 Product Controller
Buat file `backend/src/controllers/product.controller.ts`:
```typescript
import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const {
      region,
      category,
      size,
      minPrice,
      maxPrice,
      search,
      page = 1,
      limit = 12
    } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const where: any = {
      isAvailable: true
    };

    if (region) where.regionId = region;
    if (category) where.categoryId = category;
    if (search) {
      where.name = {
        contains: search as string,
        mode: 'insensitive'
      };
    }
    if (minPrice || maxPrice) {
      where.pricePerDay = {};
      if (minPrice) where.pricePerDay.gte = Number(minPrice);
      if (maxPrice) where.pricePerDay.lte = Number(maxPrice);
    }

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          region: true,
          category: true,
          images: {
            where: { isPrimary: true },
            take: 1
          },
          sizes: {
            include: {
              size: true
            }
          }
        },
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' }
      }),
      prisma.product.count({ where })
    ]);

    res.json({
      products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        totalPages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan' });
  }
};

// Implementasi controller lainnya...
```

#### 2.2 Product Routes
Update `backend/src/routes/product.routes.ts`

#### 2.3 Product Catalog Component (Frontend)
Buat file `frontend/src/app/catalog/page.tsx`

---

### 3. Implementasi Booking System

#### 3.1 Booking Controller
Buat file `backend/src/controllers/booking.controller.ts`

#### 3.2 Date Picker Component
```bash
cd frontend
npx shadcn-ui@latest add calendar
```

#### 3.3 Booking Form Component
Buat file `frontend/src/components/booking/BookingForm.tsx`

---

### 4. Implementasi Payment System

#### 4.1 Setup Midtrans
1. Daftar di https://midtrans.com
2. Dapatkan Server Key dan Client Key
3. Tambahkan ke .env

#### 4.2 Payment Service
Buat file `backend/src/services/payment.service.ts`:
```typescript
import midtransClient from 'midtrans-client';

const snap = new midtransClient.Snap({
  isProduction: process.env.MIDTRANS_IS_PRODUCTION === 'true',
  serverKey: process.env.MIDTRANS_SERVER_KEY!,
  clientKey: process.env.MIDTRANS_CLIENT_KEY!
});

export const createMidtransTransaction = async (booking: any) => {
  const parameter = {
    transaction_details: {
      order_id: booking.bookingNumber,
      gross_amount: Number(booking.totalPrice) + Number(booking.depositAmount)
    },
    customer_details: {
      first_name: booking.user.fullName,
      email: booking.user.email,
      phone: booking.user.phone
    },
    item_details: [
      {
        id: booking.product.id,
        price: Number(booking.totalPrice),
        quantity: 1,
        name: `Sewa ${booking.product.name}`
      },
      {
        id: 'deposit',
        price: Number(booking.depositAmount),
        quantity: 1,
        name: 'Deposit'
      }
    ]
  };

  const transaction = await snap.createTransaction(parameter);
  return transaction;
};
```

---

### 5. Implementasi Notification System

#### 5.1 Email Service
Buat file `backend/src/services/email.service.ts`:
```typescript
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

export const sendBookingConfirmation = async (
  to: string,
  bookingData: any
) => {
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject: 'Konfirmasi Booking - Baju Adat',
    html: `
      <h1>Booking Berhasil!</h1>
      <p>Nomor Booking: ${bookingData.bookingNumber}</p>
      <p>Produk: ${bookingData.product.name}</p>
      <p>Tanggal: ${bookingData.startDate} - ${bookingData.endDate}</p>
      <p>Total: Rp ${bookingData.totalPrice.toLocaleString('id-ID')}</p>
    `
  };

  await transporter.sendMail(mailOptions);
};
```

#### 5.2 WhatsApp Service
Buat file `backend/src/services/whatsapp.service.ts`

---

### 6. Implementasi Admin Dashboard

#### 6.1 Dashboard Stats API
Buat file `backend/src/controllers/admin.controller.ts`

#### 6.2 Dashboard Components
- `frontend/src/app/admin/dashboard/page.tsx`
- `frontend/src/components/admin/StatsCard.tsx`
- `frontend/src/components/admin/RevenueChart.tsx`

---

### 7. Testing

#### 7.1 Test Authentication
```bash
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
```

#### 7.2 Test Products
```bash
# Get all products
curl http://localhost:5000/api/products

# Get product detail
curl http://localhost:5000/api/products/<product-id>
```

---

### 8. Deployment

#### 8.1 Backend Deployment (Railway)
1. Push code ke GitHub
2. Connect Railway ke repository
3. Set environment variables
4. Deploy

#### 8.2 Frontend Deployment (Vercel)
```bash
cd frontend
vercel
```

---

## 📝 Notes

- Selalu test setiap fitur sebelum melanjutkan ke fitur berikutnya
- Gunakan Postman/Thunder Client untuk test API
- Commit code secara berkala
- Dokumentasikan setiap perubahan

## 🆘 Troubleshooting

### Database Connection Error
```bash
# Check PostgreSQL status
# Windows: Services > PostgreSQL

# Test connection
npx prisma db pull
```

### Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Or change PORT in .env
```

### CORS Error
Pastikan FRONTEND_URL di backend .env sesuai dengan URL frontend Anda.
