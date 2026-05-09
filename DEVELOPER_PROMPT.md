# 🎯 Developer Prompt - Website Penyewaan Baju Adat

## 📌 Project Overview

Buatkan website penyewaan baju adat Indonesia dengan fitur lengkap untuk customer dan admin, menggunakan tech stack modern dengan design modern classic (white & yellow gold).

---

## 🎨 Design Requirements

### Color Scheme
- **Primary**: White (#FFFFFF) - dominan, memberikan kesan rapi dan luas
- **Accent**: Yellow Gold (#FFD700, #FFC107) - untuk highlight, button, dan elemen penting
- **Text**: Dark Gray (#1F2937)
- **Background**: Light Gray (#F9FAFB)

### Design Style
- **Modern Classic**: Perpaduan tampilan elegan dan bersih
- **Minimalist Layout**: Struktur terorganisir dengan white space yang baik
- **Typography**: 
  - Heading: Playfair Display / Cormorant Garamond (elegant)
  - Body: Inter / Poppins (modern, readable)
- **UI Elements**:
  - Glassmorphism untuk card
  - Smooth transitions & animations
  - Hover effects yang interaktif
  - Rounded corners (8-16px)
  - Subtle shadows

### Animation & Interactions
- Framer Motion untuk smooth transitions
- Hover animations pada cards dan buttons
- Fade-in effects saat scroll
- Smooth scrolling
- Loading states yang elegant

---

## 🛠️ Tech Stack

### Frontend
```
Framework: Next.js 14 (App Router) + TypeScript
Styling: Tailwind CSS
UI Components: Shadcn/ui
Animation: Framer Motion (atau motion.dev)
Carousel: Swiper.js
Icons: Lucide React
Forms: React Hook Form + Zod
State: Zustand
HTTP: Axios
```

### Backend
```
Runtime: Node.js + TypeScript
Framework: Express.js
Database: PostgreSQL
ORM: Prisma
Auth: JWT + bcrypt
Upload: Multer + Cloudinary
Payment: Midtrans
Email: Nodemailer
WhatsApp: Twilio API
Validation: Zod
```

---

## ✨ Fitur Lengkap

### 1. Katalog & Produk
- [x] Grid katalog dengan foto berkualitas tinggi
- [x] Detail produk lengkap dengan multiple images
- [x] Size chart untuk setiap produk (lingkar dada, pinggang, pinggul, tinggi)
- [x] Filter berdasarkan:
  - Daerah adat (Jawa, Bali, Sumatera, dll)
  - Kategori (Pengantin, Tari, Sehari-hari)
  - Ukuran (S, M, L, XL, XXL)
  - Range harga
- [x] Pencarian real-time
- [x] Informasi harga sewa per hari
- [x] Informasi deposit
- [x] Informasi denda keterlambatan

### 2. Sistem Booking
- [x] Kalender ketersediaan produk
- [x] Pemilihan tanggal sewa (start & end date)
- [x] Pengecekan stok real-time
- [x] Perhitungan otomatis:
  - Total hari sewa
  - Total harga (hari x harga per hari)
  - Deposit
  - Grand total
- [x] Konfirmasi booking
- [x] Booking number unik

### 3. Sistem Pembayaran
- [x] Integrasi Midtrans:
  - Virtual Account (semua bank)
  - E-wallet (GoPay, OVO, Dana, ShopeePay)
  - Kartu Kredit
- [x] Upload bukti pembayaran manual
- [x] Status pembayaran real-time
- [x] Verifikasi pembayaran oleh admin
- [x] Notifikasi pembayaran berhasil

### 4. User Management
- [x] Register customer
- [x] Login (customer & admin)
- [x] Profile management
- [x] Riwayat transaksi
- [x] Status booking
- [x] Membership system dengan diskon

### 5. Review & Rating
- [x] Rating 1-5 bintang
- [x] Komentar review
- [x] Display average rating
- [x] Filter review
- [x] Review hanya untuk yang sudah sewa

### 6. Notifikasi
- [x] Email notifications:
  - Konfirmasi booking
  - Pembayaran berhasil
  - Reminder pengembalian (H-1, H-day)
  - Overdue notice
  - Request review
- [x] WhatsApp notifications (sama seperti email)
- [x] In-app notification center
- [x] Badge untuk unread notifications

### 7. Admin Dashboard
- [x] Dashboard analytics:
  - Total revenue
  - Total bookings
  - Active rentals
  - Total customers
  - Growth charts
- [x] Manajemen Produk:
  - CRUD products
  - Upload multiple images
  - Set primary image
  - Manage stock per size
  - Set pricing & deposit
- [x] Manajemen Booking:
  - View all bookings
  - Filter by status
  - Confirm booking
  - Mark as returned
  - Calculate late fees
- [x] Manajemen Pembayaran:
  - View all payments
  - Verify manual payments
  - Refund handling
- [x] Manajemen User:
  - View all customers
  - Activate/deactivate account
  - View booking history
- [x] Laporan:
  - Revenue report
  - Popular products
  - Customer statistics
  - Export to Excel/PDF

### 8. Fitur Tambahan
- [x] FAQ page dengan kategori
- [x] Contact page dengan form
- [x] Google Maps untuk lokasi toko
- [x] WhatsApp floating button untuk live chat
- [x] Rekomendasi ukuran otomatis (berdasarkan tinggi & berat)
- [x] Perhitungan denda otomatis untuk keterlambatan
- [x] Multi-language (ID & EN)
- [x] SEO optimization
- [x] Responsive design (mobile-first)

---

## 📁 Struktur Database (Prisma Schema)

### Tables:
1. **users** - Customer & Admin data
2. **regions** - Daerah asal pakaian adat
3. **categories** - Kategori pakaian
4. **products** - Katalog produk
5. **product_images** - Multiple images per product
6. **sizes** - Master ukuran (S, M, L, XL, XXL)
7. **product_sizes** - Stock per ukuran per produk
8. **bookings** - Data pemesanan
9. **payments** - Data pembayaran
10. **reviews** - Ulasan pelanggan
11. **notifications** - Notifikasi sistem
12. **memberships** - Data membership
13. **faqs** - Frequently Asked Questions
14. **settings** - Konfigurasi sistem

---

## 🎯 User Flow

### Customer Flow:
1. Browse katalog → Filter/Search
2. Lihat detail produk → Check size chart
3. Pilih tanggal & ukuran → Check availability
4. Booking → Review order
5. Pilih metode pembayaran → Pay
6. Upload bukti (jika manual) → Wait verification
7. Terima konfirmasi → Ambil barang
8. Kembalikan barang → Give review

### Admin Flow:
1. Login admin dashboard
2. View statistics & reports
3. Manage products (CRUD, upload images)
4. Manage bookings (confirm, track)
5. Verify payments
6. Manage customers
7. Handle returns & late fees
8. Respond to customer inquiries

---

## 🔐 Security Requirements

- Password hashing dengan bcrypt (salt rounds: 10)
- JWT authentication dengan expiry
- Input validation dengan Zod
- SQL injection prevention (Prisma ORM)
- XSS protection
- CORS configuration
- Rate limiting untuk API
- Secure file upload (type & size validation)
- Environment variables untuk sensitive data

---

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px
- Touch-friendly buttons (min 44x44px)
- Optimized images untuk mobile
- Hamburger menu untuk mobile

---

## 🚀 Performance Optimization

- Image optimization (Next.js Image component)
- Lazy loading untuk images & components
- Code splitting
- API response caching
- Database query optimization
- CDN untuk static assets (Cloudinary)
- Minification & compression

---

## 📊 Analytics & Tracking

- Google Analytics integration
- Track user behavior
- Conversion tracking
- Popular products tracking
- Revenue tracking
- Customer retention metrics

---

## 🧪 Testing Requirements

- Unit tests untuk critical functions
- Integration tests untuk API endpoints
- E2E tests untuk user flows
- Payment gateway testing (sandbox)
- Email/WhatsApp notification testing
- Cross-browser testing
- Mobile device testing

---

## 📝 Documentation

- API documentation (endpoints, request/response)
- Database schema documentation
- Setup guide untuk development
- Deployment guide
- User manual untuk admin
- Code comments untuk complex logic

---

## 🎁 Nice to Have (Future Enhancements)

- [ ] AI-powered size recommendation (ML model)
- [ ] Virtual try-on (AR)
- [ ] Mobile app (React Native)
- [ ] Social media integration
- [ ] Loyalty points system
- [ ] Referral program
- [ ] Blog untuk konten budaya
- [ ] Multi-tenant untuk franchise
- [ ] Inventory management system
- [ ] Barcode/QR scanning
- [ ] Automated reminder system
- [ ] Customer segmentation
- [ ] A/B testing framework

---

## 🎨 Component Library (Shadcn/ui)

Install components yang dibutuhkan:
```bash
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
npx shadcn-ui@latest add form
npx shadcn-ui@latest add sheet
npx shadcn-ui@latest add skeleton
```

---

## 🌐 API Endpoints Summary

### Public Endpoints:
- `POST /api/auth/register` - Register customer
- `POST /api/auth/login` - Login
- `GET /api/products` - Get products with filters
- `GET /api/products/:id` - Get product detail
- `GET /api/regions` - Get all regions
- `GET /api/categories` - Get all categories
- `GET /api/reviews/product/:id` - Get product reviews

### Protected Endpoints (Customer):
- `GET /api/auth/profile` - Get profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/bookings` - Create booking
- `GET /api/bookings` - Get user bookings
- `POST /api/payments/create` - Create payment
- `POST /api/payments/upload-proof` - Upload proof
- `POST /api/reviews` - Create review
- `GET /api/notifications` - Get notifications

### Admin Endpoints:
- `GET /api/admin/dashboard/stats` - Dashboard stats
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `POST /api/admin/products/:id/images` - Upload images
- `GET /api/admin/bookings` - Get all bookings
- `PUT /api/admin/bookings/:id/confirm` - Confirm booking
- `PUT /api/admin/payments/:id/verify` - Verify payment
- `GET /api/admin/users` - Get all users

---

## 💡 Implementation Tips

1. **Start with MVP**: Implement core features first (auth, catalog, booking, payment)
2. **Test as you go**: Test each feature before moving to next
3. **Use TypeScript**: Type safety prevents bugs
4. **Follow conventions**: Consistent naming & structure
5. **Error handling**: Proper error messages & logging
6. **Security first**: Validate all inputs, sanitize data
7. **Performance**: Optimize queries, use pagination
8. **Documentation**: Comment complex logic
9. **Git workflow**: Commit frequently with clear messages
10. **Code review**: Review before merging to main

---

## 📞 Support & Resources

- **Prisma Docs**: https://www.prisma.io/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Shadcn/ui**: https://ui.shadcn.com
- **Framer Motion**: https://www.framer.com/motion
- **Midtrans Docs**: https://docs.midtrans.com
- **Twilio Docs**: https://www.twilio.com/docs

---

**Good luck with the implementation! 🚀**
