# 🏗️ Architecture Overview

Dokumentasi arsitektur sistem Website Penyewaan Baju Adat.

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Browser    │  │    Mobile    │  │    Tablet    │      │
│  │  (Desktop)   │  │   (Phone)    │  │    (iPad)    │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                  │                  │               │
│         └──────────────────┼──────────────────┘              │
│                            │                                  │
└────────────────────────────┼──────────────────────────────────┘
                             │
                             │ HTTPS
                             │
┌────────────────────────────▼──────────────────────────────────┐
│                      FRONTEND LAYER                            │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              Next.js 14 (App Router)                     │  │
│  ├─────────────────────────────────────────────────────────┤  │
│  │                                                           │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │  │
│  │  │  Pages   │  │Components│  │  Hooks   │  │  Store  │ │  │
│  │  │          │  │          │  │          │  │(Zustand)│ │  │
│  │  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │  │
│  │                                                           │  │
│  │  ┌──────────────────────────────────────────────────┐   │  │
│  │  │         UI Components (Shadcn/ui)                 │   │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  │                                                           │  │
│  │  ┌──────────────────────────────────────────────────┐   │  │
│  │  │    Styling (Tailwind CSS + Framer Motion)        │   │  │
│  │  └──────────────────────────────────────────────────┘   │  │
│  │                                                           │  │
│  └───────────────────────────┬───────────────────────────────┘  │
│                              │                                   │
└──────────────────────────────┼───────────────────────────────────┘
                               │
                               │ REST API (Axios)
                               │
┌──────────────────────────────▼───────────────────────────────────┐
│                       BACKEND LAYER                               │
├───────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │              Express.js + TypeScript                         │ │
│  ├─────────────────────────────────────────────────────────────┤ │
│  │                                                               │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │ │
│  │  │   Routes     │  │ Controllers  │  │  Services    │      │ │
│  │  │              │  │              │  │              │      │ │
│  │  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │ │
│  │         │                  │                  │               │ │
│  │         └──────────────────┼──────────────────┘              │ │
│  │                            │                                  │ │
│  │  ┌─────────────────────────▼──────────────────────────────┐ │ │
│  │  │              Middleware Layer                           │ │ │
│  │  │  • Authentication (JWT)                                 │ │ │
│  │  │  • Authorization (Role-based)                           │ │ │
│  │  │  • Validation (Zod)                                     │ │ │
│  │  │  • Error Handling                                       │ │ │
│  │  │  • File Upload (Multer)                                 │ │ │
│  │  └─────────────────────────────────────────────────────────┘ │ │
│  │                                                               │ │
│  └───────────────────────────┬───────────────────────────────────┘ │
│                              │                                     │
└──────────────────────────────┼─────────────────────────────────────┘
                               │
                               │ Prisma ORM
                               │
┌──────────────────────────────▼─────────────────────────────────────┐
│                      DATABASE LAYER                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │                    PostgreSQL 14+                              │ │
│  ├───────────────────────────────────────────────────────────────┤ │
│  │                                                                 │ │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐         │ │
│  │  │  users  │  │products │  │bookings │  │payments │         │ │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘         │ │
│  │                                                                 │ │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐         │ │
│  │  │ regions │  │categories│ │ reviews │  │  sizes  │         │ │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘         │ │
│  │                                                                 │ │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐         │ │
│  │  │  faqs   │  │settings │  │  notify │  │membership│        │ │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘         │ │
│  │                                                                 │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                                  │
├──────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │  Cloudinary  │  │   Midtrans   │  │    Twilio    │              │
│  │  (Images)    │  │  (Payment)   │  │  (WhatsApp)  │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │   Gmail      │  │ Google Maps  │  │   Vercel     │              │
│  │   (Email)    │  │  (Location)  │  │  (Hosting)   │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                        │
└──────────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow

### 1. User Registration Flow
```
User Input (Frontend)
    │
    ├─> Validation (React Hook Form + Zod)
    │
    ├─> API Request (POST /api/auth/register)
    │
    ├─> Backend Validation (Zod)
    │
    ├─> Password Hashing (bcrypt)
    │
    ├─> Save to Database (Prisma)
    │
    ├─> Generate JWT Token
    │
    └─> Return User + Token
```

### 2. Product Browsing Flow
```
User Opens Catalog
    │
    ├─> Apply Filters (Region, Category, Size, Price)
    │
    ├─> API Request (GET /api/products?filters)
    │
    ├─> Database Query (Prisma with WHERE clause)
    │
    ├─> Return Products with Images
    │
    └─> Display in Grid with Pagination
```

### 3. Booking Flow
```
User Selects Product
    │
    ├─> Choose Date Range
    │
    ├─> Check Availability (GET /api/products/:id/availability)
    │
    ├─> Select Size
    │
    ├─> Calculate Price (days × pricePerDay + deposit)
    │
    ├─> Create Booking (POST /api/bookings)
    │
    ├─> Generate Booking Number
    │
    ├─> Update Stock (decrease available)
    │
    ├─> Send Confirmation Email
    │
    └─> Redirect to Payment
```

### 4. Payment Flow
```
User Chooses Payment Method
    │
    ├─> If Midtrans:
    │   ├─> Create Transaction (Midtrans API)
    │   ├─> Get Snap Token
    │   ├─> Open Payment Modal
    │   ├─> User Completes Payment
    │   ├─> Midtrans Webhook Notification
    │   └─> Update Payment Status
    │
    └─> If Manual Transfer:
        ├─> Show Bank Account Details
        ├─> User Uploads Proof
        ├─> Admin Verifies
        └─> Update Payment Status
```

### 5. Admin Dashboard Flow
```
Admin Login
    │
    ├─> Verify Admin Role (Middleware)
    │
    ├─> Load Dashboard Stats
    │   ├─> Total Revenue
    │   ├─> Total Bookings
    │   ├─> Active Rentals
    │   └─> Customer Count
    │
    ├─> Display Charts
    │   ├─> Revenue Trend
    │   ├─> Popular Products
    │   └─> Booking Status
    │
    └─> Manage Resources
        ├─> Products (CRUD)
        ├─> Bookings (Confirm, Complete)
        ├─> Payments (Verify)
        └─> Users (Activate/Deactivate)
```

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                           │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Layer 1: Network Security                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • HTTPS/TLS Encryption                                 │ │
│  │  • CORS Configuration                                   │ │
│  │  • Rate Limiting                                        │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Layer 2: Authentication                                     │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • JWT Token (7 days expiry)                           │ │
│  │  • Password Hashing (bcrypt, 10 rounds)                │ │
│  │  • Token Validation Middleware                         │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Layer 3: Authorization                                      │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • Role-Based Access Control (RBAC)                    │ │
│  │  • Customer vs Admin permissions                       │ │
│  │  • Resource ownership validation                       │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Layer 4: Input Validation                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • Zod Schema Validation                               │ │
│  │  • SQL Injection Prevention (Prisma ORM)               │ │
│  │  • XSS Protection                                      │ │
│  │  • File Upload Validation                              │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Layer 5: Data Protection                                    │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • Environment Variables (.env)                        │ │
│  │  • Sensitive Data Encryption                           │ │
│  │  • Secure Payment Gateway (Midtrans)                   │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Database Schema Relationships

```
┌──────────┐         ┌──────────┐         ┌──────────┐
│  users   │────────>│ bookings │<────────│ products │
└──────────┘    1:N  └──────────┘   N:1   └──────────┘
     │                     │                     │
     │ 1:1                 │ 1:1                 │ 1:N
     ▼                     ▼                     ▼
┌──────────┐         ┌──────────┐         ┌──────────┐
│membership│         │ payments │         │  images  │
└──────────┘         └──────────┘         └──────────┘
     
     │ 1:N                                       │ N:1
     ▼                                           ▼
┌──────────┐         ┌──────────┐         ┌──────────┐
│  notify  │         │ reviews  │         │ regions  │
└──────────┘         └──────────┘         └──────────┘
                                                │ N:1
                                                ▼
                                          ┌──────────┐
                                          │categories│
                                          └──────────┘
                                                │ N:1
                                                ▼
                                          ┌──────────┐
                                          │  sizes   │
                                          └──────────┘
                                                │ N:N
                                                ▼
                                          ┌──────────┐
                                          │prod_sizes│
                                          └──────────┘
```

## 🔄 State Management

### Frontend State (Zustand)

```
┌─────────────────────────────────────────────────────────┐
│                   ZUSTAND STORES                         │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  authStore                                               │
│  ├─ user: User | null                                    │
│  ├─ token: string | null                                 │
│  ├─ isAuthenticated: boolean                             │
│  ├─ setAuth(user, token)                                 │
│  ├─ logout()                                             │
│  └─ updateUser(user)                                     │
│                                                           │
│  cartStore (Future)                                      │
│  ├─ items: CartItem[]                                    │
│  ├─ addItem(item)                                        │
│  ├─ removeItem(id)                                       │
│  └─ clearCart()                                          │
│                                                           │
│  notificationStore (Future)                              │
│  ├─ notifications: Notification[]                        │
│  ├─ unreadCount: number                                  │
│  ├─ addNotification(notification)                        │
│  └─ markAsRead(id)                                       │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    PRODUCTION SETUP                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Frontend (Vercel)                                           │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • Next.js App                                          │ │
│  │  • Edge Functions                                       │ │
│  │  • CDN (Global)                                         │ │
│  │  • Auto SSL                                             │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Backend (Railway / Heroku / VPS)                            │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • Node.js Server                                       │ │
│  │  • Auto Scaling                                         │ │
│  │  • Health Checks                                        │ │
│  │  • Logging & Monitoring                                 │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Database (Railway / Supabase / AWS RDS)                     │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • PostgreSQL                                           │ │
│  │  • Automated Backups                                    │ │
│  │  • Connection Pooling                                   │ │
│  │  • Read Replicas (Optional)                             │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  File Storage (Cloudinary)                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • Image Upload                                         │ │
│  │  • CDN Delivery                                         │ │
│  │  • Image Optimization                                   │ │
│  │  • Transformation API                                   │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## 📈 Performance Optimization

```
Frontend Optimization:
├─ Image Optimization (Next.js Image)
├─ Code Splitting (Dynamic Imports)
├─ Lazy Loading (React.lazy)
├─ Caching (SWR / React Query)
├─ Minification & Compression
└─ CDN Delivery

Backend Optimization:
├─ Database Indexing
├─ Query Optimization (Prisma)
├─ Response Caching (Redis - Future)
├─ Connection Pooling
├─ Compression (gzip)
└─ Rate Limiting

Database Optimization:
├─ Proper Indexing
├─ Query Optimization
├─ Connection Pooling
├─ Read Replicas (Future)
└─ Regular Maintenance
```

## 🔍 Monitoring & Logging

```
┌─────────────────────────────────────────────────────────┐
│                  MONITORING STACK                        │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  Application Monitoring                                  │
│  ├─ Error Tracking (Sentry - Future)                    │
│  ├─ Performance Monitoring                               │
│  ├─ User Analytics (Google Analytics)                    │
│  └─ Custom Events                                        │
│                                                           │
│  Server Monitoring                                       │
│  ├─ CPU & Memory Usage                                   │
│  ├─ Request/Response Times                               │
│  ├─ Error Rates                                          │
│  └─ Uptime Monitoring                                    │
│                                                           │
│  Database Monitoring                                     │
│  ├─ Query Performance                                    │
│  ├─ Connection Pool Status                               │
│  ├─ Storage Usage                                        │
│  └─ Slow Query Log                                       │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

## 🎯 Scalability Strategy

### Horizontal Scaling
- Multiple backend instances behind load balancer
- Database read replicas
- CDN for static assets
- Microservices architecture (future)

### Vertical Scaling
- Increase server resources
- Database optimization
- Caching layer (Redis)
- Queue system for background jobs

### Caching Strategy
```
Level 1: Browser Cache (Static Assets)
Level 2: CDN Cache (Images, CSS, JS)
Level 3: Application Cache (API Responses)
Level 4: Database Cache (Query Results)
```

---

**Architecture Version**: 1.0.0
**Last Updated**: 2024
**Status**: ✅ Foundation Complete
