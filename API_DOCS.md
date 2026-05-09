# API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

Semua endpoint yang memerlukan autentikasi harus menyertakan header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register
```http
POST /auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "fullName": "John Doe",
  "phone": "081234567890",
  "address": "Jl. Example No. 123" // optional
}
```

**Response:**
```json
{
  "message": "Registrasi berhasil",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "John Doe",
    "phone": "081234567890",
    "role": "CUSTOMER",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "token": "jwt-token"
}
```

### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login berhasil",
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "John Doe",
    "phone": "081234567890",
    "role": "CUSTOMER"
  },
  "token": "jwt-token"
}
```

### Get Profile
```http
GET /auth/profile
```
*Requires authentication*

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "fullName": "John Doe",
    "phone": "081234567890",
    "address": "Jl. Example No. 123",
    "role": "CUSTOMER",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "membership": null
  }
}
```

### Update Profile
```http
PUT /auth/profile
```
*Requires authentication*

**Request Body:**
```json
{
  "fullName": "John Doe Updated",
  "phone": "081234567890",
  "address": "Jl. New Address No. 456"
}
```

---

## Products Endpoints

### Get All Products
```http
GET /products?region=<regionId>&category=<categoryId>&size=<sizeId>&minPrice=<number>&maxPrice=<number>&search=<query>&page=1&limit=12
```

**Query Parameters:**
- `region` (optional): Filter by region ID
- `category` (optional): Filter by category ID
- `size` (optional): Filter by size ID
- `minPrice` (optional): Minimum price
- `maxPrice` (optional): Maximum price
- `search` (optional): Search by product name
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 12)

**Response:**
```json
{
  "products": [
    {
      "id": "uuid",
      "name": "Kebaya Jawa Pengantin",
      "description": "Kebaya pengantin adat Jawa...",
      "pricePerDay": 500000,
      "depositAmount": 1000000,
      "lateFeePerDay": 100000,
      "isAvailable": true,
      "region": {
        "id": "uuid",
        "name": "Jawa Tengah"
      },
      "category": {
        "id": "uuid",
        "name": "Pakaian Pengantin"
      },
      "images": [
        {
          "id": "uuid",
          "imageUrl": "https://...",
          "isPrimary": true
        }
      ],
      "sizes": [
        {
          "id": "uuid",
          "size": {
            "name": "M",
            "chest": 90,
            "waist": 75,
            "hips": 95
          },
          "available": 2
        }
      ]
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 50,
    "totalPages": 5
  }
}
```

### Get Product Detail
```http
GET /products/:id
```

**Response:**
```json
{
  "product": {
    "id": "uuid",
    "name": "Kebaya Jawa Pengantin",
    "description": "Deskripsi lengkap...",
    "pricePerDay": 500000,
    "depositAmount": 1000000,
    "lateFeePerDay": 100000,
    "isAvailable": true,
    "totalStock": 5,
    "availableStock": 3,
    "region": {
      "id": "uuid",
      "name": "Jawa Tengah",
      "description": "..."
    },
    "category": {
      "id": "uuid",
      "name": "Pakaian Pengantin"
    },
    "images": [...],
    "sizes": [...],
    "reviews": [
      {
        "id": "uuid",
        "rating": 5,
        "comment": "Sangat bagus!",
        "user": {
          "fullName": "Jane Doe"
        },
        "createdAt": "2024-01-01T00:00:00.000Z"
      }
    ],
    "averageRating": 4.8,
    "totalReviews": 25
  }
}
```

### Check Availability
```http
GET /products/:id/availability?startDate=2024-01-01&endDate=2024-01-03&sizeId=<uuid>
```

**Response:**
```json
{
  "available": true,
  "availableStock": 2,
  "bookedDates": [
    {
      "startDate": "2024-01-05",
      "endDate": "2024-01-07"
    }
  ]
}
```

### Get Regions
```http
GET /regions
```

**Response:**
```json
{
  "regions": [
    {
      "id": "uuid",
      "name": "Jawa Barat",
      "description": "...",
      "imageUrl": "https://..."
    }
  ]
}
```

### Get Categories
```http
GET /categories
```

**Response:**
```json
{
  "categories": [
    {
      "id": "uuid",
      "name": "Pakaian Pengantin",
      "description": "...",
      "imageUrl": "https://..."
    }
  ]
}
```

---

## Bookings Endpoints

### Create Booking
```http
POST /bookings
```
*Requires authentication*

**Request Body:**
```json
{
  "productId": "uuid",
  "productSizeId": "uuid",
  "startDate": "2024-01-01",
  "endDate": "2024-01-03",
  "notes": "Untuk acara pernikahan"
}
```

**Response:**
```json
{
  "message": "Booking berhasil dibuat",
  "booking": {
    "id": "uuid",
    "bookingNumber": "BK-20240101-001",
    "productId": "uuid",
    "startDate": "2024-01-01",
    "endDate": "2024-01-03",
    "totalDays": 3,
    "pricePerDay": 500000,
    "totalPrice": 1500000,
    "depositAmount": 1000000,
    "status": "PENDING",
    "product": {
      "name": "Kebaya Jawa Pengantin",
      "images": [...]
    }
  }
}
```

### Get User Bookings
```http
GET /bookings?status=<status>&page=1&limit=10
```
*Requires authentication*

**Response:**
```json
{
  "bookings": [
    {
      "id": "uuid",
      "bookingNumber": "BK-20240101-001",
      "startDate": "2024-01-01",
      "endDate": "2024-01-03",
      "totalPrice": 1500000,
      "status": "CONFIRMED",
      "product": {
        "name": "Kebaya Jawa Pengantin",
        "images": [...]
      },
      "payment": {
        "status": "PAID"
      }
    }
  ],
  "pagination": {...}
}
```

### Get Booking Detail
```http
GET /bookings/:id
```
*Requires authentication*

### Cancel Booking
```http
PUT /bookings/:id/cancel
```
*Requires authentication*

---

## Payments Endpoints

### Create Payment
```http
POST /payments/create
```
*Requires authentication*

**Request Body:**
```json
{
  "bookingId": "uuid",
  "method": "BANK_TRANSFER" // or "E_WALLET", "CREDIT_CARD"
}
```

**Response:**
```json
{
  "payment": {
    "id": "uuid",
    "amount": 2500000,
    "status": "PENDING",
    "midtransToken": "token-for-snap" // if using Midtrans
  }
}
```

### Upload Payment Proof
```http
POST /payments/upload-proof
```
*Requires authentication*

**Request Body (multipart/form-data):**
```
bookingId: uuid
proofImage: file
```

### Get Payment Status
```http
GET /payments/:bookingId
```
*Requires authentication*

---

## Reviews Endpoints

### Create Review
```http
POST /reviews
```
*Requires authentication*

**Request Body:**
```json
{
  "bookingId": "uuid",
  "productId": "uuid",
  "rating": 5,
  "comment": "Sangat bagus dan berkualitas!"
}
```

### Get Product Reviews
```http
GET /reviews/product/:productId?page=1&limit=10
```

---

## Admin Endpoints

All admin endpoints require authentication with ADMIN role.

### Dashboard Stats
```http
GET /admin/dashboard/stats
```

**Response:**
```json
{
  "stats": {
    "totalRevenue": 50000000,
    "totalBookings": 150,
    "activeBookings": 25,
    "totalCustomers": 300,
    "revenueGrowth": 15.5,
    "bookingsGrowth": 10.2
  },
  "recentBookings": [...],
  "topProducts": [...]
}
```

### Create Product
```http
POST /admin/products
```

**Request Body:**
```json
{
  "name": "Kebaya Jawa Pengantin",
  "description": "...",
  "regionId": "uuid",
  "categoryId": "uuid",
  "pricePerDay": 500000,
  "depositAmount": 1000000,
  "lateFeePerDay": 100000,
  "totalStock": 5,
  "sizes": [
    {
      "sizeId": "uuid",
      "stock": 2
    }
  ]
}
```

### Upload Product Images
```http
POST /admin/products/:id/images
```

**Request Body (multipart/form-data):**
```
images: file[]
primaryImageIndex: 0
```

### Get All Bookings (Admin)
```http
GET /admin/bookings?status=<status>&page=1&limit=20
```

### Confirm Booking
```http
PUT /admin/bookings/:id/confirm
```

### Verify Payment
```http
PUT /admin/payments/:id/verify
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Validasi gagal",
  "errors": [
    {
      "field": "email",
      "message": "Email tidak valid"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "message": "Token tidak valid"
}
```

### 403 Forbidden
```json
{
  "message": "Akses ditolak. Hanya admin yang diizinkan."
}
```

### 404 Not Found
```json
{
  "message": "Resource tidak ditemukan"
}
```

### 500 Internal Server Error
```json
{
  "message": "Terjadi kesalahan pada server"
}
```
