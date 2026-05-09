# ❓ Developer FAQ

Pertanyaan yang sering ditanyakan oleh developer saat mengerjakan project ini.

---

## 🚀 Getting Started

### Q: Dari mana saya harus mulai?
**A:** Mulai dari file [START_HERE.md](./START_HERE.md), kemudian ikuti [QUICK_START.md](./QUICK_START.md) untuk setup environment.

### Q: Apa saja yang perlu diinstall?
**A:** 
- Node.js 18+
- PostgreSQL 14+
- Git
- Code editor (VS Code recommended)

### Q: Berapa lama waktu setup?
**A:** Sekitar 5-10 menit jika semua prerequisites sudah terinstall.

---

## 🗄️ Database

### Q: Bagaimana cara membuat database?
**A:**
```bash
# PostgreSQL command line
createdb baju_adat_db

# Atau via psql
psql -U postgres
CREATE DATABASE baju_adat_db;
\q
```

### Q: Bagaimana cara menjalankan migrations?
**A:**
```bash
cd backend
npx prisma generate
npx prisma migrate dev --name init
```

### Q: Bagaimana cara melihat data di database?
**A:**
```bash
npx prisma studio
# Buka http://localhost:5555
```

### Q: Bagaimana cara reset database?
**A:**
```bash
npx prisma migrate reset
# WARNING: Ini akan menghapus semua data!
```

### Q: Bagaimana cara seed database dengan data dummy?
**A:**
```bash
# Buat file prisma/seed.ts terlebih dahulu
npm run prisma:seed
```

### Q: Error "Can't reach database server"?
**A:** 
- Pastikan PostgreSQL running
- Check DATABASE_URL di .env
- Test connection: `psql -U postgres -d baju_adat_db`

---

## 🔐 Authentication

### Q: Bagaimana cara test authentication?
**A:**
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

### Q: Bagaimana cara menggunakan JWT token?
**A:**
```javascript
// Frontend (Axios)
axios.get('/api/auth/profile', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});

// Atau gunakan interceptor (sudah disetup di lib/api.ts)
```

### Q: Berapa lama JWT token valid?
**A:** Default 7 hari (bisa diubah di JWT_EXPIRES_IN di .env)

### Q: Bagaimana cara logout?
**A:**
```javascript
// Frontend
localStorage.removeItem('token');
authStore.logout();
```

---

## 🎨 Frontend

### Q: Bagaimana cara menambah page baru?
**A:**
```bash
# Next.js App Router
# Buat folder di src/app/
mkdir src/app/about
# Buat file page.tsx
touch src/app/about/page.tsx
```

### Q: Bagaimana cara menggunakan Shadcn components?
**A:**
```bash
# Install component
npx shadcn-ui@latest add button

# Import dan gunakan
import { Button } from "@/components/ui/button";
<Button>Click me</Button>
```

### Q: Bagaimana cara menambah route baru?
**A:**
```typescript
// Next.js App Router otomatis routing berdasarkan folder
// Contoh:
// src/app/catalog/page.tsx → /catalog
// src/app/product/[id]/page.tsx → /product/:id
```

### Q: Bagaimana cara fetch data dari API?
**A:**
```typescript
// Gunakan API client yang sudah dibuat
import { productsAPI } from '@/lib/api';

const products = await productsAPI.getAll();
```

### Q: Bagaimana cara handle loading state?
**A:**
```typescript
const [loading, setLoading] = useState(false);

const fetchData = async () => {
  setLoading(true);
  try {
    const data = await api.get('/products');
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
```

### Q: Bagaimana cara menggunakan Framer Motion?
**A:**
```typescript
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

---

## 🔧 Backend

### Q: Bagaimana cara menambah endpoint baru?
**A:**
```typescript
// 1. Buat controller
// backend/src/controllers/product.controller.ts
export const getProducts = async (req, res) => {
  // logic here
};

// 2. Buat route
// backend/src/routes/product.routes.ts
router.get('/products', getProducts);

// 3. Register di index.ts
app.use('/api', productRoutes);
```

### Q: Bagaimana cara menggunakan Prisma?
**A:**
```typescript
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Create
const user = await prisma.user.create({
  data: { email, password, fullName }
});

// Read
const users = await prisma.user.findMany();
const user = await prisma.user.findUnique({ where: { id } });

// Update
const user = await prisma.user.update({
  where: { id },
  data: { fullName }
});

// Delete
await prisma.user.delete({ where: { id } });
```

### Q: Bagaimana cara handle error?
**A:**
```typescript
try {
  // your code
} catch (error) {
  console.error('Error:', error);
  res.status(500).json({ 
    message: 'Terjadi kesalahan',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
}
```

### Q: Bagaimana cara validasi input?
**A:**
```typescript
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
});

try {
  const validatedData = schema.parse(req.body);
} catch (error) {
  return res.status(400).json({ 
    message: 'Validasi gagal',
    errors: error.errors 
  });
}
```

---

## 📦 Dependencies

### Q: Bagaimana cara install dependency baru?
**A:**
```bash
# Backend
cd backend
npm install package-name

# Frontend
cd frontend
npm install package-name
```

### Q: Package apa yang sudah terinstall?
**A:** Lihat [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) bagian Tech Stack.

### Q: Kenapa ada error "Module not found"?
**A:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## 🐛 Troubleshooting

### Q: Port 5000 sudah digunakan?
**A:**
```bash
# Option 1: Kill process
npx kill-port 5000

# Option 2: Ubah port di .env
PORT=5001
```

### Q: CORS error?
**A:** 
- Check FRONTEND_URL di backend/.env
- Pastikan sesuai dengan URL frontend Anda
- Default: `http://localhost:3000`

### Q: Prisma Client error?
**A:**
```bash
npx prisma generate
```

### Q: TypeScript error?
**A:**
```bash
# Check tsconfig.json
# Restart TypeScript server di VS Code
# Cmd/Ctrl + Shift + P → "TypeScript: Restart TS Server"
```

### Q: Hot reload tidak jalan?
**A:**
```bash
# Backend: Restart dev server
npm run dev

# Frontend: Restart dev server
npm run dev
```

---

## 🎨 Styling

### Q: Bagaimana cara mengubah warna primary?
**A:** Edit `frontend/tailwind.config.ts`:
```typescript
colors: {
  primary: {
    DEFAULT: "#FFD700", // Ubah ini
    // ...
  }
}
```

### Q: Bagaimana cara menambah custom utility class?
**A:** Edit `frontend/src/app/globals.css`:
```css
@layer utilities {
  .my-custom-class {
    /* styles */
  }
}
```

### Q: Bagaimana cara menggunakan custom font?
**A:**
```typescript
// layout.tsx
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

// Gunakan di className
<body className={inter.className}>
```

---

## 🔄 State Management

### Q: Bagaimana cara menggunakan Zustand store?
**A:**
```typescript
// Create store
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 }))
}));

// Use in component
const { count, increment } = useStore();
```

### Q: Bagaimana cara persist state?
**A:**
```typescript
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({ /* state */ }),
    { name: 'storage-name' }
  )
);
```

---

## 📡 API

### Q: Bagaimana cara test API endpoint?
**A:**
```bash
# Menggunakan curl
curl http://localhost:5000/api/products

# Atau gunakan Postman/Thunder Client
```

### Q: Bagaimana cara handle API error di frontend?
**A:**
```typescript
try {
  const data = await api.get('/products');
} catch (error) {
  if (error.response) {
    // Server responded with error
    console.error(error.response.data.message);
  } else if (error.request) {
    // No response from server
    console.error('Server tidak merespon');
  } else {
    // Other errors
    console.error(error.message);
  }
}
```

### Q: Bagaimana cara menambah header ke request?
**A:**
```typescript
// Sudah dihandle oleh interceptor di lib/api.ts
// Token otomatis ditambahkan jika ada di localStorage
```

---

## 🖼️ File Upload

### Q: Bagaimana cara upload image?
**A:**
```typescript
// Frontend
const formData = new FormData();
formData.append('image', file);

await axios.post('/api/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});

// Backend (Multer + Cloudinary)
// Lihat IMPLEMENTATION_GUIDE.md
```

### Q: Apa format image yang didukung?
**A:** JPG, JPEG, PNG, WebP (max 5MB)

---

## 💳 Payment

### Q: Bagaimana cara test Midtrans?
**A:**
- Gunakan sandbox mode (MIDTRANS_IS_PRODUCTION=false)
- Gunakan test card numbers dari [Midtrans Docs](https://docs.midtrans.com/en/technical-reference/sandbox-test)

### Q: Bagaimana cara handle payment callback?
**A:**
```typescript
// Midtrans akan hit webhook endpoint
// POST /api/payments/midtrans-notification
// Verify signature dan update payment status
```

---

## 📧 Email & Notifications

### Q: Bagaimana cara test email?
**A:**
- Gunakan Gmail dengan App Password
- Atau gunakan Mailtrap untuk testing
- Setup di EMAIL_* environment variables

### Q: Bagaimana cara send email?
**A:**
```typescript
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

await transporter.sendMail({
  from: process.env.EMAIL_FROM,
  to: 'user@example.com',
  subject: 'Subject',
  html: '<p>Content</p>'
});
```

---

## 🚀 Deployment

### Q: Bagaimana cara deploy backend?
**A:**
- Railway: Connect GitHub → Deploy
- Heroku: `git push heroku main`
- VPS: Setup Node.js → PM2 → Nginx

### Q: Bagaimana cara deploy frontend?
**A:**
```bash
# Vercel (recommended)
npm install -g vercel
vercel

# Atau connect GitHub di Vercel dashboard
```

### Q: Apa yang perlu disetup sebelum deploy?
**A:**
- Environment variables
- Production database
- Domain & SSL
- Payment gateway (production mode)
- Email service

---

## 🧪 Testing

### Q: Bagaimana cara test aplikasi?
**A:**
```bash
# Manual testing
# 1. Test semua user flows
# 2. Test di berbagai browser
# 3. Test di mobile devices

# Automated testing (future)
npm test
```

### Q: Apa yang harus ditest?
**A:**
- Authentication flow
- Product browsing
- Booking flow
- Payment flow
- Admin functions
- Error handling

---

## 📚 Documentation

### Q: Dimana dokumentasi lengkapnya?
**A:** Lihat daftar file di [START_HERE.md](./START_HERE.md)

### Q: Bagaimana cara update dokumentasi?
**A:** Edit file .md yang relevan dan commit changes.

---

## 🤝 Collaboration

### Q: Bagaimana cara contribute?
**A:**
```bash
# 1. Create branch
git checkout -b feature/my-feature

# 2. Make changes
# 3. Commit
git add .
git commit -m "feat: add my feature"

# 4. Push
git push origin feature/my-feature

# 5. Create Pull Request
```

### Q: Apa naming convention untuk commit?
**A:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `refactor:` - Code refactoring
- `test:` - Tests
- `chore:` - Maintenance

---

## 💡 Best Practices

### Q: Apa best practices yang harus diikuti?
**A:**
1. **Code Style**
   - Use TypeScript
   - Follow ESLint rules
   - Use Prettier for formatting

2. **Git**
   - Commit often
   - Write clear commit messages
   - Use branches for features

3. **Security**
   - Never commit .env files
   - Validate all inputs
   - Use prepared statements (Prisma)
   - Hash passwords
   - Use HTTPS in production

4. **Performance**
   - Optimize images
   - Use pagination
   - Cache when possible
   - Minimize bundle size

5. **Testing**
   - Test before commit
   - Test in different browsers
   - Test on mobile devices

---

## 🆘 Getting Help

### Q: Dimana saya bisa mendapat bantuan?
**A:**
1. Baca dokumentasi di folder ini
2. Check [IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)
3. Search di Stack Overflow
4. Check official docs:
   - [Next.js](https://nextjs.org/docs)
   - [Prisma](https://www.prisma.io/docs)
   - [Tailwind](https://tailwindcss.com/docs)

### Q: Bagaimana cara report bug?
**A:**
1. Check apakah bug sudah dilaporkan
2. Create GitHub issue
3. Include:
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots (if applicable)
   - Environment info

---

## 📊 Progress Tracking

### Q: Bagaimana cara track progress?
**A:** Gunakan [PROGRESS_CHECKLIST.md](./PROGRESS_CHECKLIST.md)

### Q: Berapa lama estimasi waktu development?
**A:** 
- MVP (core features): 6-8 minggu
- Full features: 12-14 minggu
- Testing & deployment: 2 minggu

---

## 🎯 Next Steps

### Q: Apa yang harus saya lakukan setelah setup?
**A:**
1. ✅ Explore codebase
2. ✅ Baca IMPLEMENTATION_GUIDE.md
3. ✅ Implement product catalog
4. ✅ Implement booking system
5. ✅ Continue dengan checklist

### Q: Fitur mana yang harus dikerjakan dulu?
**A:** Ikuti priority di [PROGRESS_CHECKLIST.md](./PROGRESS_CHECKLIST.md):
1. Authentication ✅
2. Product Management
3. Booking System
4. Payment Integration
5. Admin Dashboard

---

**Masih ada pertanyaan?**
- 📧 Email: support@bajuadat.com
- 💬 Create GitHub Issue
- 📖 Baca dokumentasi lengkap

---

**Last Updated**: 2024  
**Version**: 1.0.0
