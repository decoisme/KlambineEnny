# 🔄 User Flows - Website Penyewaan Baju Adat

Dokumentasi alur pengguna untuk semua fitur utama.

---

## 👤 Customer Flows

### 1. Registration Flow

```
┌─────────────────────────────────────────────────────────────┐
│                    REGISTRATION FLOW                         │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> User clicks "Daftar" button
  │
  ├─> Navigate to /register page
  │
  ├─> Fill registration form:
  │   ├─ Email
  │   ├─ Password (min 6 chars)
  │   ├─ Full Name
  │   ├─ Phone Number
  │   └─ Address (optional)
  │
  ├─> Click "Daftar" button
  │
  ├─> Frontend validation (React Hook Form + Zod)
  │   ├─ Valid? → Continue
  │   └─ Invalid? → Show error messages
  │
  ├─> Send POST /api/auth/register
  │
  ├─> Backend validation (Zod)
  │   ├─ Valid? → Continue
  │   └─ Invalid? → Return 400 error
  │
  ├─> Check if email exists
  │   ├─ Exists? → Return "Email sudah terdaftar"
  │   └─ Not exists? → Continue
  │
  ├─> Hash password (bcrypt)
  │
  ├─> Save to database (Prisma)
  │
  ├─> Generate JWT token
  │
  ├─> Return user + token
  │
  ├─> Frontend saves token to localStorage
  │
  ├─> Update auth store (Zustand)
  │
  ├─> Send welcome email (optional)
  │
  └─> Redirect to homepage or catalog

END
```

### 2. Login Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      LOGIN FLOW                              │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> User clicks "Masuk" button
  │
  ├─> Navigate to /login page
  │
  ├─> Fill login form:
  │   ├─ Email
  │   └─ Password
  │
  ├─> Click "Masuk" button
  │
  ├─> Frontend validation
  │
  ├─> Send POST /api/auth/login
  │
  ├─> Backend finds user by email
  │   ├─ Found? → Continue
  │   └─ Not found? → Return "Email atau password salah"
  │
  ├─> Check if user is active
  │   ├─ Active? → Continue
  │   └─ Inactive? → Return "Akun tidak aktif"
  │
  ├─> Verify password (bcrypt.compare)
  │   ├─ Valid? → Continue
  │   └─ Invalid? → Return "Email atau password salah"
  │
  ├─> Generate JWT token
  │
  ├─> Return user + token
  │
  ├─> Frontend saves token
  │
  ├─> Update auth store
  │
  └─> Redirect to previous page or homepage

END
```

### 3. Browse Catalog Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   BROWSE CATALOG FLOW                        │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> User navigates to /catalog
  │
  ├─> Load initial products (GET /api/products)
  │
  ├─> Display products in grid
  │
  ├─> User can:
  │   │
  │   ├─> Apply Filters:
  │   │   ├─ Select Region (Jawa, Bali, Sumatera, etc.)
  │   │   ├─ Select Category (Pengantin, Tari, etc.)
  │   │   ├─ Select Size (S, M, L, XL, XXL)
  │   │   └─ Set Price Range (min-max)
  │   │
  │   ├─> Search:
  │   │   └─ Type product name
  │   │
  │   ├─> Sort:
  │   │   ├─ Newest
  │   │   ├─ Price: Low to High
  │   │   ├─ Price: High to Low
  │   │   └─ Most Popular
  │   │
  │   └─> Paginate:
  │       ├─ Next page
  │       └─ Previous page
  │
  ├─> Each filter/search triggers:
  │   └─> GET /api/products?filters
  │
  ├─> Display filtered results
  │
  ├─> User clicks product card
  │
  └─> Navigate to /product/[id]

END
```

### 4. Product Detail Flow

```
┌─────────────────────────────────────────────────────────────┐
│                  PRODUCT DETAIL FLOW                         │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> User navigates to /product/[id]
  │
  ├─> Load product detail (GET /api/products/:id)
  │
  ├─> Display:
  │   ├─ Image Gallery (Swiper carousel)
  │   ├─ Product Name
  │   ├─ Region & Category
  │   ├─ Description
  │   ├─ Price per Day
  │   ├─ Deposit Amount
  │   ├─ Late Fee
  │   ├─ Available Sizes
  │   ├─ Size Chart (modal)
  │   ├─ Average Rating
  │   └─ Reviews
  │
  ├─> User can:
  │   │
  │   ├─> View Size Chart:
  │   │   ├─ Click "Lihat Size Chart"
  │   │   └─ Show modal with measurements
  │   │
  │   ├─> View Reviews:
  │   │   ├─ Scroll to reviews section
  │   │   ├─ See ratings & comments
  │   │   └─ Filter by rating
  │   │
  │   └─> Book Product:
  │       ├─ Click "Sewa Sekarang" button
  │       └─ Navigate to booking page
  │
  └─> Continue to Booking Flow

END
```

### 5. Booking Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     BOOKING FLOW                             │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> User clicks "Sewa Sekarang"
  │
  ├─> Check if logged in:
  │   ├─ Yes? → Continue
  │   └─ No? → Redirect to /login
  │
  ├─> Navigate to /booking?productId=xxx
  │
  ├─> Display booking form:
  │   ├─ Product info
  │   ├─ Date range picker
  │   ├─ Size selector
  │   └─ Notes (optional)
  │
  ├─> User selects dates:
  │   ├─ Start Date
  │   └─ End Date
  │
  ├─> Check availability:
  │   └─> GET /api/products/:id/availability
  │       ├─ Available? → Show green indicator
  │       └─ Not available? → Show red indicator + suggest dates
  │
  ├─> User selects size
  │
  ├─> Calculate price:
  │   ├─ Total Days = End Date - Start Date
  │   ├─ Rental Price = Days × Price per Day
  │   ├─ Deposit = Product Deposit Amount
  │   └─ Grand Total = Rental Price + Deposit
  │
  ├─> Display price summary
  │
  ├─> User adds notes (optional)
  │
  ├─> Click "Lanjut ke Pembayaran"
  │
  ├─> Validate form
  │
  ├─> Send POST /api/bookings
  │
  ├─> Backend:
  │   ├─ Validate dates
  │   ├─ Check availability
  │   ├─ Generate booking number
  │   ├─ Calculate prices
  │   ├─ Create booking record
  │   ├─ Update stock (decrease available)
  │   └─ Return booking data
  │
  ├─> Send confirmation email
  │
  ├─> Navigate to /payment?bookingId=xxx
  │
  └─> Continue to Payment Flow

END
```

### 6. Payment Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     PAYMENT FLOW                             │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> User arrives at /payment?bookingId=xxx
  │
  ├─> Load booking details
  │
  ├─> Display payment options:
  │   ├─ Midtrans (Online)
  │   │   ├─ Virtual Account
  │   │   ├─ E-Wallet (GoPay, OVO, Dana)
  │   │   └─ Credit Card
  │   │
  │   └─ Manual Transfer
  │       └─ Bank Transfer
  │
  ├─> User selects payment method
  │
  ├─> IF Midtrans:
  │   │
  │   ├─> Click "Bayar Sekarang"
  │   │
  │   ├─> Send POST /api/payments/create
  │   │
  │   ├─> Backend:
  │   │   ├─ Create Midtrans transaction
  │   │   ├─ Get Snap token
  │   │   ├─ Save payment record
  │   │   └─ Return token
  │   │
  │   ├─> Open Midtrans Snap modal
  │   │
  │   ├─> User completes payment
  │   │
  │   ├─> Midtrans sends webhook:
  │   │   └─> POST /api/payments/midtrans-notification
  │   │
  │   ├─> Backend updates payment status
  │   │
  │   ├─> Send confirmation email
  │   │
  │   └─> Redirect to success page
  │
  └─> IF Manual Transfer:
      │
      ├─> Display bank account details
      │
      ├─> User transfers money
      │
      ├─> User uploads payment proof:
      │   ├─ Select image file
      │   └─> POST /api/payments/upload-proof
      │
      ├─> Backend:
      │   ├─ Upload to Cloudinary
      │   ├─ Save proof URL
      │   └─ Set status to PENDING
      │
      ├─> Show "Menunggu Verifikasi" message
      │
      ├─> Admin verifies payment
      │
      ├─> Send confirmation email
      │
      └─> Booking status updated to CONFIRMED

END
```

### 7. View Orders Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   VIEW ORDERS FLOW                           │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> User navigates to /orders
  │
  ├─> Load user bookings (GET /api/bookings)
  │
  ├─> Display bookings list:
  │   ├─ Booking Number
  │   ├─ Product Name & Image
  │   ├─ Dates
  │   ├─ Total Price
  │   ├─ Status Badge
  │   └─ Action Buttons
  │
  ├─> Filter by status:
  │   ├─ All
  │   ├─ Pending
  │   ├─ Confirmed
  │   ├─ Active
  │   ├─ Returned
  │   └─ Cancelled
  │
  ├─> User clicks booking card
  │
  ├─> Navigate to /orders/[id]
  │
  ├─> Display booking detail:
  │   ├─ Full booking info
  │   ├─ Payment status
  │   ├─ Timeline
  │   └─ Actions
  │
  ├─> User can:
  │   │
  │   ├─> Cancel Booking (if PENDING):
  │   │   ├─> PUT /api/bookings/:id/cancel
  │   │   └─> Refund deposit
  │   │
  │   ├─> Upload Payment Proof (if PENDING):
  │   │   └─> Navigate to payment page
  │   │
  │   └─> Leave Review (if RETURNED):
  │       └─> Navigate to review form
  │
  └─> END

END
```

### 8. Leave Review Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   LEAVE REVIEW FLOW                          │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> User navigates to /review?bookingId=xxx
  │
  ├─> Check if eligible:
  │   ├─ Booking status = RETURNED? → Continue
  │   └─ Otherwise → Show error
  │
  ├─> Display review form:
  │   ├─ Product info
  │   ├─ Star rating (1-5)
  │   └─ Comment textarea
  │
  ├─> User selects rating (click stars)
  │
  ├─> User writes comment
  │
  ├─> Click "Kirim Review"
  │
  ├─> Validate form
  │
  ├─> Send POST /api/reviews
  │
  ├─> Backend:
  │   ├─ Validate booking
  │   ├─ Check if already reviewed
  │   ├─ Save review
  │   └─ Update product average rating
  │
  ├─> Show success message
  │
  └─> Redirect to product page

END
```

---

## 👨‍💼 Admin Flows

### 9. Admin Login Flow

```
┌─────────────────────────────────────────────────────────────┐
│                   ADMIN LOGIN FLOW                           │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> Admin navigates to /login
  │
  ├─> Enter credentials:
  │   ├─ Email: admin@bajuadat.com
  │   └─ Password: admin123
  │
  ├─> Send POST /api/auth/login
  │
  ├─> Backend verifies credentials
  │
  ├─> Check user role:
  │   ├─ Role = ADMIN? → Continue
  │   └─ Role = CUSTOMER? → Redirect to homepage
  │
  ├─> Generate JWT token
  │
  ├─> Return user + token
  │
  ├─> Frontend saves token
  │
  └─> Redirect to /admin/dashboard

END
```

### 10. Manage Products Flow

```
┌─────────────────────────────────────────────────────────────┐
│                 MANAGE PRODUCTS FLOW                         │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> Admin navigates to /admin/products
  │
  ├─> Load products list (GET /api/admin/products)
  │
  ├─> Display products table:
  │   ├─ Image
  │   ├─ Name
  │   ├─ Region
  │   ├─ Category
  │   ├─ Price
  │   ├─ Stock
  │   └─ Actions (Edit, Delete)
  │
  ├─> Admin can:
  │   │
  │   ├─> CREATE Product:
  │   │   ├─ Click "Tambah Produk"
  │   │   ├─ Fill form:
  │   │   │   ├─ Name
  │   │   │   ├─ Description
  │   │   │   ├─ Region
  │   │   │   ├─ Category
  │   │   │   ├─ Price per Day
  │   │   │   ├─ Deposit
  │   │   │   ├─ Late Fee
  │   │   │   └─ Sizes & Stock
  │   │   ├─ Upload images (multiple)
  │   │   ├─ Set primary image
  │   │   ├─> POST /admin/products
  │   │   └─> POST /admin/products/:id/images
  │   │
  │   ├─> EDIT Product:
  │   │   ├─ Click "Edit" button
  │   │   ├─ Load product data
  │   │   ├─ Update form fields
  │   │   ├─> PUT /admin/products/:id
  │   │   └─ Show success message
  │   │
  │   └─> DELETE Product:
  │       ├─ Click "Delete" button
  │       ├─ Show confirmation dialog
  │       ├─ Confirm deletion
  │       ├─> DELETE /admin/products/:id
  │       └─ Remove from list
  │
  └─> END

END
```

### 11. Manage Bookings Flow

```
┌─────────────────────────────────────────────────────────────┐
│                 MANAGE BOOKINGS FLOW                         │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> Admin navigates to /admin/bookings
  │
  ├─> Load all bookings (GET /admin/bookings)
  │
  ├─> Display bookings table:
  │   ├─ Booking Number
  │   ├─ Customer Name
  │   ├─ Product
  │   ├─ Dates
  │   ├─ Total Price
  │   ├─ Status
  │   └─ Actions
  │
  ├─> Filter by:
  │   ├─ Status
  │   ├─ Date range
  │   └─ Customer
  │
  ├─> Admin can:
  │   │
  │   ├─> CONFIRM Booking:
  │   │   ├─ Click "Konfirmasi"
  │   │   ├─> PUT /admin/bookings/:id/confirm
  │   │   ├─ Update status to CONFIRMED
  │   │   ├─ Send confirmation email
  │   │   └─ Update display
  │   │
  │   ├─> MARK as RETURNED:
  │   │   ├─ Click "Tandai Dikembalikan"
  │   │   ├─ Check return date
  │   │   ├─ Calculate late fee (if any)
  │   │   ├─> PUT /admin/bookings/:id/return
  │   │   ├─ Update status to RETURNED
  │   │   ├─ Restore stock
  │   │   ├─ Process deposit refund
  │   │   └─ Send review request email
  │   │
  │   └─> VIEW Details:
  │       ├─ Click booking row
  │       ├─ Show detail modal
  │       └─ Display full info
  │
  └─> END

END
```

### 12. Verify Payments Flow

```
┌─────────────────────────────────────────────────────────────┐
│                 VERIFY PAYMENTS FLOW                         │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> Admin navigates to /admin/payments
  │
  ├─> Load pending payments (GET /admin/payments?status=PENDING)
  │
  ├─> Display payments table:
  │   ├─ Booking Number
  │   ├─ Customer Name
  │   ├─ Amount
  │   ├─ Payment Method
  │   ├─ Proof Image
  │   └─ Actions
  │
  ├─> Admin clicks "Lihat Bukti"
  │
  ├─> Open image viewer modal
  │
  ├─> Admin verifies payment:
  │   │
  │   ├─> IF Valid:
  │   │   ├─ Click "Verifikasi"
  │   │   ├─> PUT /admin/payments/:id/verify
  │   │   ├─ Update payment status to PAID
  │   │   ├─ Update booking status to CONFIRMED
  │   │   ├─ Send confirmation email
  │   │   └─ Remove from pending list
  │   │
  │   └─> IF Invalid:
  │       ├─ Click "Tolak"
  │       ├─ Enter rejection reason
  │       ├─> PUT /admin/payments/:id/reject
  │       ├─ Update payment status to FAILED
  │       ├─ Send rejection email
  │       └─ Customer can re-upload
  │
  └─> END

END
```

### 13. Dashboard Analytics Flow

```
┌─────────────────────────────────────────────────────────────┐
│                DASHBOARD ANALYTICS FLOW                      │
└─────────────────────────────────────────────────────────────┘

START
  │
  ├─> Admin navigates to /admin/dashboard
  │
  ├─> Load dashboard stats (GET /admin/dashboard/stats)
  │
  ├─> Display statistics:
  │   ├─ Total Revenue (this month)
  │   ├─ Total Bookings (this month)
  │   ├─ Active Rentals (current)
  │   ├─ Total Customers
  │   ├─ Revenue Growth (%)
  │   └─ Bookings Growth (%)
  │
  ├─> Display charts:
  │   ├─ Revenue Trend (line chart)
  │   ├─ Bookings by Status (pie chart)
  │   └─ Popular Products (bar chart)
  │
  ├─> Display tables:
  │   ├─ Recent Bookings (last 10)
  │   ├─ Pending Payments (need action)
  │   └─ Low Stock Products (alert)
  │
  ├─> Admin can:
  │   ├─ Change date range
  │   ├─ Export reports
  │   └─ Quick actions
  │
  └─> END

END
```

---

## 🔔 Notification Flows

### 14. Email Notification Flow

```
┌─────────────────────────────────────────────────────────────┐
│               EMAIL NOTIFICATION FLOW                        │
└─────────────────────────────────────────────────────────────┘

Triggers:
│
├─> Booking Created:
│   ├─ Send to: Customer
│   ├─ Subject: "Booking Berhasil"
│   └─ Content: Booking details + payment instructions
│
├─> Payment Confirmed:
│   ├─ Send to: Customer
│   ├─ Subject: "Pembayaran Berhasil"
│   └─ Content: Confirmation + pickup instructions
│
├─> Return Reminder (H-1):
│   ├─ Send to: Customer
│   ├─ Subject: "Pengingat Pengembalian"
│   └─ Content: Return date + location
│
├─> Overdue Notice:
│   ├─ Send to: Customer
│   ├─ Subject: "Keterlambatan Pengembalian"
│   └─ Content: Late fee calculation
│
└─> Review Request:
    ├─ Send to: Customer
    ├─ Subject: "Berikan Review"
    └─ Content: Review link + incentive

END
```

---

## 📊 Summary

**Total Flows**: 14 flows
- **Customer Flows**: 8 flows
- **Admin Flows**: 5 flows
- **System Flows**: 1 flow

**Key User Journeys**:
1. Registration → Login → Browse → Book → Pay → Review
2. Admin Login → Dashboard → Manage → Verify → Report

---

**Last Updated**: 2024  
**Version**: 1.0.0
