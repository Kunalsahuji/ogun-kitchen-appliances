# Customer Product Registration - API Documentation

## Overview
Customers can register their purchased kitchen appliances with warranty tracking, invoice storage, and service history.

## Endpoints

### 1. Register Product
**Method:** `POST`  
**Endpoint:** `/api/customer-products`  
**Authentication:** Required (Bearer Token)  
**Content-Type:** `multipart/form-data`

**Form Data:**
```json
{
  "productName": "Mixer Grinder",
  "brand": "Kitchen Appliance",
  "modelNumber": "KH-MX500",
  "purchaseDate": "2024-01-15",
  "warrantyMonths": 24,
  "invoice": "[File Object]"  // Optional
}
```

**Success Response (201):**
```json
{
  "success": true,
  "data": {
    "customerProduct": {
      "_id": "507f1f77bcf86cd799439011",
      "customerId": "507f1f77bcf86cd799439012",
      "productName": "Mixer Grinder",
      "brand": "Kitchen Appliance",
      "modelNumber": "KH-MX500",
      "purchaseDate": "2024-01-15T00:00:00.000Z",
      "warrantyMonths": 24,
      "warrantyExpireDate": "2026-01-15T00:00:00.000Z",
      "invoiceUrl": "https://res.cloudinary.com/.../invoice.pdf",
      "invoicePublicId": "ogun-kitchen/customer-products/invoices/...",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

---

### 2. Get All Customer Products
**Method:** `GET`  
**Endpoint:** `/api/customer-products`  
**Authentication:** Required

**Query Parameters:**
- `page` (optional): Page number, default 1
- `limit` (optional): Items per page, default 10
- `sort` (optional): Sort field, default "-createdAt"
- `status` (optional): Filter by status (active, expired, claimed)

**Example:** `GET /api/customer-products?page=1&limit=10&status=active`

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "customerProducts": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "customerId": "507f1f77bcf86cd799439012",
        "productName": "Mixer Grinder",
        "brand": "Kitchen Appliance",
        "modelNumber": "KH-MX500",
        "purchaseDate": "2024-01-15T00:00:00.000Z",
        "warrantyMonths": 24,
        "warrantyExpireDate": "2026-01-15T00:00:00.000Z",
        "invoiceUrl": "https://res.cloudinary.com/.../invoice.pdf",
        "status": "active"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "pages": 1
    }
  }
}
```

---

### 3. Get Single Customer Product
**Method:** `GET`  
**Endpoint:** `/api/customer-products/:id`  
**Authentication:** Required

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "customerProduct": {
      "_id": "507f1f77bcf86cd799439011",
      "customerId": "507f1f77bcf86cd799439012",
      "productName": "Mixer Grinder",
      "brand": "Kitchen Appliance",
      "modelNumber": "KH-MX500",
      "purchaseDate": "2024-01-15T00:00:00.000Z",
      "warrantyMonths": 24,
      "warrantyExpireDate": "2026-01-15T00:00:00.000Z",
      "invoiceUrl": "https://res.cloudinary.com/.../invoice.pdf",
      "status": "active",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

---

### 4. Update Customer Product
**Method:** `PUT`  
**Endpoint:** `/api/customer-products/:id`  
**Authentication:** Required

**Form Data (all optional):**
```json
{
  "productName": "Mixer Grinder",
  "brand": "Kitchen Appliance",
  "modelNumber": "KH-MX500-V2",
  "purchaseDate": "2024-01-15",
  "warrantyMonths": 24,
  "invoice": "[File Object]"  // Update invoice
}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "customerProduct": {
      "_id": "507f1f77bcf86cd799439011",
      "customerId": "507f1f77bcf86cd799439012",
      "productName": "Mixer Grinder",
      "brand": "Kitchen Appliance",
      "modelNumber": "KH-MX500-V2",
      "purchaseDate": "2024-01-15T00:00:00.000Z",
      "warrantyMonths": 24,
      "warrantyExpireDate": "2026-01-15T00:00:00.000Z",
      "invoiceUrl": "https://res.cloudinary.com/.../invoice-new.pdf",
      "status": "active",
      "updatedAt": "2024-06-15T14:20:00.000Z"
    }
  }
}
```

---

### 5. Delete Customer Product
**Method:** `DELETE`  
**Endpoint:** `/api/customer-products/:id`  
**Authentication:** Required

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "message": "Product registration deleted successfully"
  }
}
```

---

## Error Responses

**400 - Bad Request:**
```json
{
  "success": false,
  "message": "Please provide productName, brand, purchaseDate, and warrantyMonths"
}
```

**403 - Forbidden:**
```json
{
  "success": false,
  "message": "Not authorized to view this product registration"
}
```

**404 - Not Found:**
```json
{
  "success": false,
  "message": "Product registration not found"
}
```

**500 - Server Error:**
```json
{
  "success": false,
  "message": "Error uploading invoice"
}
```

---

## Frontend Integration

### Postman Collection Request Templates

#### Register Product
```json
{
  "method": "POST",
  "header": [],
  "body": {
    "mode": "formdata",
    "formdata": [
      {
        "key": "productName",
        "value": "Mixer Grinder",
        "type": "text"
      },
      {
        "key": "brand",
        "value": "Kitchen Appliance",
        "type": "text"
      },
      {
        "key": "modelNumber",
        "value": "KH-MX500",
        "type": "text"
      },
      {
        "key": "purchaseDate",
        "value": "2024-01-15",
        "type": "text"
      },
      {
        "key": "warrantyMonths",
        "value": "24",
        "type": "text"
      },
      {
        "key": "invoice",
        "type": "file",
        "src": "path/to/invoice.pdf"
      }
    ]
  },
  "url": {
    "raw": "{{base_url}}/customer-products",
    "host": ["{{base_url}}"],
    "path": ["customer-products"]
  }
}
```

#### Get All Customer Products
```json
{
  "method": "GET",
  "header": [],
  "url": {
    "raw": "{{base_url}}/customer-products?page=1&limit=10&status=active",
    "host": ["{{base_url}}"],
    "path": ["customer-products"],
    "query": [
      {
        "key": "page",
        "value": "1"
      },
      {
        "key": "limit",
        "value": "10"
      },
      {
        "key": "status",
        "value": "active"
      }
    ]
  }
}
```

#### Get Single Product
```json
{
  "method": "GET",
  "header": [],
  "url": {
    "raw": "{{base_url}}/customer-products/507f1f77bcf86cd799439011",
    "host": ["{{base_url}}"],
    "path": ["customer-products", "507f1f77bcf86cd799439011"]
  }
}
```

#### Update Product
```json
{
  "method": "PUT",
  "header": [],
  "body": {
    "mode": "formdata",
    "formdata": [
      {
        "key": "warrantyMonths",
        "value": "36",
        "type": "text"
      },
      {
        "key": "invoice",
        "type": "file",
        "src": "path/to/new-invoice.pdf"
      }
    ]
  },
  "url": {
    "raw": "{{base_url}}/customer-products/507f1f77bcf86cd799439011",
    "host": ["{{base_url}}"],
    "path": ["customer-products", "507f1f77bcf86cd799439011"]
  }
}
```

#### Delete Product
```json
{
  "method": "DELETE",
  "header": [],
  "url": {
    "raw": "{{base_url}}/customer-products/507f1f77bcf86cd799439011",
    "host": ["{{base_url}}"],
    "path": ["customer-products", "507f1f77bcf86cd799439011"]
  }
}
```

---

## Warranty Status Logic

- **Active:** Purchase date + warranty months > current date
- **Expired:** Purchase date + warranty months ≤ current date
- **Claimed:** Manual status update (for warranty claimed products)

---

## Security & Validation

✅ JWT Token Authentication Required  
✅ Customer can only access their own products  
✅ File upload validation (images, PDFs only)  
✅ Cloudinary secure storage for invoices  
✅ Input validation & sanitization  
✅ Rate limiting on all endpoints
