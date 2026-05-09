# Website Penyewaan Baju Adat - Struktur Project

## Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion / Motion.dev
- **UI Components**: Shadcn/ui
- **Carousel**: Swiper.js
- **Icons**: Lucide React
- **Form Handling**: React Hook Form + Zod
- **State Management**: Zustand
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **File Upload**: Multer + Cloudinary
- **Payment Gateway**: Midtrans
- **Email**: Nodemailer
- **WhatsApp API**: Twilio / WA Business API
- **Validation**: Zod

## Struktur Folder

```
baju-adat-rental/
├── frontend/                    # Next.js Application
│   ├── src/
│   │   ├── app/                # App Router
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   ├── (customer)/
│   │   │   │   ├── catalog/
│   │   │   │   ├── product/[id]/
│   │   │   │   ├── booking/
│   │   │   │   ├── profile/
│   │   │   │   └── orders/
│   │   │   ├── (admin)/
│   │   │   │   └── dashboard/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── faq/
│   │   │   └── layout.tsx
│   │   ├── components/
│   │   │   ├── ui/             # Shadcn components
│   │   │   ├── layout/
│   │   │   ├── catalog/
│   │   │   ├── booking/
│   │   │   └── admin/
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   ├── utils.ts
│   │   │   └── validations.ts
│   │   ├── hooks/
│   │   ├── store/              # Zustand stores
│   │   └── types/
│   ├── public/
│   │   ├── images/
│   │   └── icons/
│   └── package.json
│
├── backend/                     # Express.js API
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.ts
│   │   │   ├── cloudinary.ts
│   │   │   └── midtrans.ts
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   ├── product.controller.ts
│   │   │   ├── booking.controller.ts
│   │   │   ├── payment.controller.ts
│   │   │   └── admin.controller.ts
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   ├── upload.middleware.ts
│   │   │   └── validation.middleware.ts
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   ├── product.routes.ts
│   │   │   ├── booking.routes.ts
│   │   │   └── admin.routes.ts
│   │   ├── services/
│   │   │   ├── email.service.ts
│   │   │   ├── whatsapp.service.ts
│   │   │   ├── payment.service.ts
│   │   │   └── notification.service.ts
│   │   ├── utils/
│   │   │   ├── jwt.ts
│   │   │   └── helpers.ts
│   │   └── index.ts
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
│
└── README.md
```

## Fitur Utama

### 1. Katalog & Produk
- Grid katalog dengan foto berkualitas tinggi
- Detail produk lengkap dengan size chart
- Filter: daerah adat, ukuran, kategori, harga
- Pencarian real-time
- Rekomendasi ukuran otomatis

### 2. Sistem Booking
- Kalender ketersediaan
- Pemilihan tanggal sewa
- Perhitungan otomatis harga + deposit
- Konfirmasi booking

### 3. Pembayaran
- Integrasi Midtrans (VA, E-wallet, CC)
- Upload bukti pembayaran manual
- Status pembayaran real-time

### 4. User Management
- Login/Register pelanggan
- Dashboard admin
- Sistem membership
- Riwayat transaksi

### 5. Notifikasi
- Email reminder pengembalian
- WhatsApp notification
- Push notification (optional)

### 6. Admin Dashboard
- Manajemen produk & stok
- Manajemen booking & transaksi
- Laporan keuangan
- Manajemen pelanggan

### 7. Fitur Tambahan
- Review & rating
- Live chat / WhatsApp integration
- Google Maps lokasi toko
- FAQ page
- Perhitungan denda otomatis

## Design System

### Color Palette
- **Primary**: White (#FFFFFF)
- **Accent**: Yellow (#FFD700, #FFC107)
- **Text**: Dark Gray (#1F2937)
- **Background**: Light Gray (#F9FAFB)
- **Border**: Gray (#E5E7EB)

### Typography
- **Heading**: Playfair Display / Cormorant Garamond
- **Body**: Inter / Poppins

### Components Style
- Glassmorphism untuk card
- Smooth transitions
- Hover animations
- Rounded corners (8-16px)
- Subtle shadows
