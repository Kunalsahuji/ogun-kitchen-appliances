# Kitchen Appliance CRM Backend

This backend provides a scalable and secure API for the Kitchen Appliance CRM platform.

## Features
- Express API server with structured route modules
- MongoDB connection using Mongoose
- JWT authentication with role-based access control
- Input validation using `express-validator`
- Rate limiting and request sanitization
- Centralized error handling and logging using Winston

## Setup
1. Copy `.env.example` to `.env`.
2. Fill in `MONGO_URI`, `JWT_SECRET`, and other settings.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Available routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/users/me`
- `PUT /api/users/me`
- `GET /api/products`
- `POST /api/products`
- `GET /api/products/:id`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `POST /api/orders`
- `GET /api/orders`
- `GET /api/orders/:id`
- `PATCH /api/orders/:id/status`
- `POST /api/services`
- `GET /api/services`
- `PATCH /api/services/:id`

## Notes
- Protect the `JWT_SECRET` and use a strong, unique value.
- Set `CORS_ORIGIN` to your frontend host before deployment.
- Use MongoDB Atlas or another hosted MongoDB cluster for production.
