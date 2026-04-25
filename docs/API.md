# Image Connections - API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication
All authenticated endpoints require a JWT token in the `Authorization` header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Register
- **POST** `/auth/register`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }
  ```
- **Response:** `{ success: true, token: "...", user: {...} }`

### Login
- **POST** `/auth/login`
- **Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
- **Response:** `{ success: true, token: "...", user: {...} }`

---

## Product Endpoints

### Get All Products
- **GET** `/products?search=&category=&sortBy=&page=1&limit=12`
- **Query Parameters:**
  - `search` - Search by name or description
  - `category` - Filter by category (Smartphones, Accessories)
  - `sortBy` - Sort by (newest, price-low, price-high)
  - `page` - Page number
  - `limit` - Items per page
- **Response:** `{ success: true, products: [...], total: 10, pages: 1 }`

### Get Product by ID
- **GET** `/products/:id`
- **Response:** `{ success: true, product: {...} }`

### Create Product (Admin Only)
- **POST** `/products`
- **Auth:** Required (Admin role)
- **Content-Type:** `multipart/form-data`
- **Body:**
  ```
  name: "Product Name"
  description: "Product description"
  price: 999
  category: "Smartphones"
  stock: 10
  image: <file>
  ```
- **Response:** `{ success: true, product: {...} }`

### Update Product (Admin Only)
- **PATCH** `/products/:id`
- **Auth:** Required (Admin role)
- **Content-Type:** `multipart/form-data`
- **Body:** Same as Create (all fields optional except id)
- **Response:** `{ success: true, product: {...} }`

### Delete Product (Admin Only)
- **DELETE** `/products/:id`
- **Auth:** Required (Admin role)
- **Response:** `{ success: true }`

---

## Order Endpoints

### Create Order
- **POST** `/orders`
- **Auth:** Required
- **Body:**
  ```json
  {
    "items": [
      { "productId": "...", "quantity": 2 }
    ],
    "shippingAddress": {
      "name": "John Doe",
      "email": "john@example.com",
      "address": "123 Main St",
      "city": "San Francisco",
      "state": "CA",
      "zipCode": "94102",
      "country": "USA"
    },
    "totalAmount": 1099.99
  }
  ```
- **Response:** `{ success: true, order: {...} }`

### Get User's Orders
- **GET** `/orders`
- **Auth:** Required
- **Response:** `{ success: true, orders: [...] }`

### Get Order by ID
- **GET** `/orders/:id`
- **Auth:** Required
- **Response:** `{ success: true, order: {...} }`

### Confirm Payment
- **POST** `/orders/:orderId/confirm-payment`
- **Auth:** Required
- **Body:**
  ```json
  {
    "stripePaymentIntentId": "pi_..."
  }
  ```
- **Response:** `{ success: true, order: {...} }`

### Get All Orders (Admin Only)
- **GET** `/orders/admin/all?status=&page=1&limit=10`
- **Auth:** Required (Admin role)
- **Query Parameters:**
  - `status` - Filter by status (pending, completed, shipped)
  - `page` - Page number
  - `limit` - Items per page
- **Response:** `{ success: true, orders: [...], total: 50 }`

### Update Order Status (Admin Only)
- **PATCH** `/orders/:id/status`
- **Auth:** Required (Admin role)
- **Body:**
  ```json
  {
    "status": "shipped"
  }
  ```
- **Response:** `{ success: true, order: {...} }`

---

## User Endpoints

### Get All Users (Admin Only)
- **GET** `/users?page=1&limit=20`
- **Auth:** Required (Admin role)
- **Response:** `{ success: true, users: [...], total: 100 }`

### Get Dashboard Stats (Admin Only)
- **GET** `/users/stats/dashboard`
- **Auth:** Required (Admin role)
- **Response:**
  ```json
  {
    "success": true,
    "stats": {
      "totalProducts": 50,
      "totalUsers": 100,
      "totalOrders": 200,
      "totalRevenue": 50000,
      "completedOrders": 180
    }
  }
  ```

---

## Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "message": "Error description"
}
```

### Common HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden (Admin required)
- `404` - Not Found
- `500` - Server Error

---

## Example Requests

### Register & Login
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "123456",
    "confirmPassword": "123456"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "123456"
  }'
```

### Get Products
```bash
curl -X GET "http://localhost:5000/api/products?category=Smartphones&sortBy=price-low&limit=10"
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "items": [
      { "productId": "...", "quantity": 1 }
    ],
    "shippingAddress": {...},
    "totalAmount": 1199
  }'
```

---

## Test Credentials

After running the seed script:
- **Admin:** admin@imageconnections.com / 123456
- **User:** test@example.com / 123456

## Rate Limiting

Currently, no rate limiting is implemented. Production deployment should include:
- Request rate limiting
- IP-based throttling
- DDoS protection
