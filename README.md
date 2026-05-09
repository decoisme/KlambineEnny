# 🎭 Website Penyewaan Baju Adat Nusantara

Platform modern untuk penyewaan pakaian adat dan tradisional Indonesia dengan sistem booking online, pembayaran terintegrasi, dan dashboard admin yang lengkap.

## ✨ Fitur Utama

### 👥 Untuk Pelanggan
- ✅ **Katalog Lengkap** - Jelajahi koleksi pakaian adat dari berbagai daerah
- ✅ **Pencarian & Filter** - Cari berdasarkan daerah, ukuran, kategori, dan harga
- ✅ **Size Chart Detail** - Informasi ukuran lengkap untuk setiap produk
- ✅ **Booking Online** - Sistem pemesanan dengan kalender ketersediaan
- ✅ **Multiple Payment** - Bank transfer, e-wallet, kartu kredit via Midtrans
- ✅ **Upload Bukti Bayar** - Untuk pembayaran manual
- ✅ **Review & Rating** - Berikan ulasan setelah penyewaan
- ✅ **Notifikasi** - Pengingat via email dan WhatsApp
- ✅ **Membership** - Program loyalitas dengan diskon khusus
- ✅ **Riwayat Transaksi** - Lihat semua booking Anda

### 👨‍💼 Untuk Admin
- ✅ **Dashboard Analytics** - Statistik penjualan dan performa
- ✅ **Manajemen Produk** - CRUD produk dengan upload multiple images
- ✅ **Manajemen Stok** - Tracking ketersediaan real-time
- ✅ **Manajemen Booking** - Konfirmasi dan kelola semua pesanan
- ✅ **Verifikasi Pembayaran** - Approve bukti pembayaran manual
- ✅ **Manajemen User** - Kelola pelanggan dan admin
- ✅ **Laporan Keuangan** - Export data transaksi

### 🎨 Fitur Tambahan
- ✅ **Rekomendasi Ukuran** - AI-powered size recommendation
- ✅ **Live Chat** - Integrasi WhatsApp Business
- ✅ **Google Maps** - Lokasi toko dan navigasi
- ✅ **FAQ Dinamis** - Pertanyaan umum yang sering ditanyakan
- ✅ **Perhitungan Denda** - Otomatis untuk keterlambatan
- ✅ **Multi-language** - Support Bahasa Indonesia & English

## 🎨 Design System

### Color Palette
```css
Primary (Yellow Gold):
- #FFD700 (Main)
- #FFC107 (Accent)
- #FFEF66 (Light)
- #CCAC00 (Dark)

Background:
- #FFFFFF (White)
- #F9FAFB (Light Gray)
- #1F2937 (Dark Gray - Text)
```

### Typography
- **Heading**: Playfair Display (Elegant, Classic)
- **Body**: Inter (Modern, Readable)

### UI Elements
- **Glassmorphism** - Transparent cards dengan backdrop blur
- **Smooth Transitions** - Animasi halus dengan Framer Motion
- **Hover Effects** - Interactive hover states
- **Rounded Corners** - 8-16px border radius
- **Subtle Shadows** - Depth tanpa berlebihan

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework dengan App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Utility-first styling |
| **Shadcn/ui** | High-quality UI components |
| **Framer Motion** | Smooth animations |
| **Swiper.js** | Touch-enabled carousels |
| **Lucide React** | Beautiful icons |
| **Zustand** | Lightweight state management |
| **React Hook Form** | Form handling |
| **Zod** | Schema validation |
| **Axios** | HTTP client |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework |
| **TypeScript** | Type-safe backend |
| **Prisma** | Modern ORM |
| **PostgreSQL** | Relational database |
| **JWT** | Authentication |
| **bcrypt** | Password hashing |
| **Multer** | File upload handling |
| **Cloudinary** | Image storage & CDN |
| **Midtrans** | Payment gateway |
| **Nodemailer** | Email notifications |
| **Twilio** | WhatsApp notifications |

## 📁 Struktur Project

```
baju-adat-rental/
├── frontend/                 # Next.js Application
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   │   ├── (auth)/      # Auth pages (login, register)
│   │   │   ├── (customer)/  # Customer pages
│   │   │   ├── (admin)/     # Admin dashboard
│   │   │   └── layout.tsx
│   │   ├── components/      # React components
│   │   │   ├── ui/          # Shadcn components
│   │   │   ├── layout/      # Layout components
│   │   │   ├── catalog/     # Catalog components
│   │   │   └── booking/     # Booking components
│   │   ├── lib/             # Utilities
│   │   ├── store/           # Zustand stores
│   │   └── types/           # TypeScript types
│   └── public/              # Static assets
│
├── backend/                  # Express.js API
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   ├── services/        # Business logic
│   │   ├── config/          # Configuration
│   │   └── utils/           # Helper functions
│   └── prisma/
│       └── schema.prisma    # Database schema
│
├── PROJECT_STRUCTURE.md      # Detailed structure
├── SETUP_GUIDE.md           # Setup instructions
└── README.md                # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm atau yarn

### 1. Clone Repository
```bash
git clone <repository-url>
cd baju-adat-rental
```

### 2. Setup Backend
```bash
cd backend
npm install

# Setup environment variables
cp .env.example .env
# Edit .env dengan kredensial Anda

# Setup database
npx prisma migrate dev
npx prisma generate

# Run backend
npm run dev
```

Backend akan berjalan di `http://localhost:5000`

### 3. Setup Frontend
```bash
cd ../frontend
npm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local dengan konfigurasi Anda

# Run frontend
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`

## 📚 Dokumentasi Lengkap

- [Setup Guide](./SETUP_GUIDE.md) - Panduan instalasi detail
- [Project Structure](./PROJECT_STRUCTURE.md) - Struktur folder lengkap
- [API Documentation](./API_DOCS.md) - Dokumentasi API endpoints
- [Database Schema](./backend/prisma/schema.prisma) - Schema database

## 🔐 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://user:password@localhost:5432/baju_adat_db"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
MIDTRANS_SERVER_KEY="your-server-key"
MIDTRANS_CLIENT_KEY="your-client-key"
EMAIL_HOST="smtp.gmail.com"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
TWILIO_ACCOUNT_SID="your-account-sid"
TWILIO_AUTH_TOKEN="your-auth-token"
PORT=5000
FRONTEND_URL="http://localhost:3000"
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL="http://localhost:5000/api"
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY="your-client-key"
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your-maps-api-key"
```

## 🎯 Roadmap

### Phase 1 - MVP (Current)
- [x] Database schema
- [x] Authentication system
- [x] Product catalog
- [ ] Booking system
- [ ] Payment integration
- [ ] Basic admin dashboard

### Phase 2 - Enhancement
- [ ] Review & rating system
- [ ] Email notifications
- [ ] WhatsApp integration
- [ ] Advanced search & filters
- [ ] Membership program

### Phase 3 - Advanced Features
- [ ] AI size recommendation
- [ ] Live chat support
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Analytics dashboard

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines first.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

Developed with ❤️ for preserving Indonesian culture

## 📞 Support

Untuk pertanyaan atau dukungan:
- Email: support@bajuadat.com
- WhatsApp: +62 xxx xxxx xxxx
- Website: https://bajuadat.com

---

**Note**: Ini adalah template project. Sesuaikan dengan kebutuhan spesifik Anda.
#   K l a m b i n e E n n y  
 