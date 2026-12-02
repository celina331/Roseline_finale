<<<<<<< Updated upstream

# Roseline - E-Commerce Backend

**Module:** Web Application and Mobile Development (WAMD)  
**Lab:** TD-TP 3 - Build an E-Commerce Backend  
**Academic Year:** 2026-2027  
**Institution:** Higher National School of Advanced Technologies (ENSTA)  
**Proposed by:** Dr. S. SENHADJI  
**Student:** Celine TACHEKORT

---

## 1. Project Description

Roseline is an e-commerce backend application developed using Node.js, Express.js and MongoDB.

The main objective of this project is to create a REST API that manages products and users for an online store.

The backend provides product management, user registration, login and JWT authentication to protect selected API endpoints.

---

## 2. Technologies Used

- Node.js - Backend runtime environment
- Express.js - REST API framework
- MongoDB - NoSQL database
- Mongoose - MongoDB object modeling
- JavaScript - Programming language
- JWT - Authentication and authorization
- bcrypt - Password hashing
- Postman / Thunder Client - API testing
- Git and GitHub - Version control

---

## 3. Project Structure

```text
backend/
│
├── config/
│   └── db.js
│
├── controllers/
│
├── middleware/
│
├── models/
│
├── routes/
│
├── .env
├── .env.example
├── .gitignore
├── app.js
├── server.js
├── seed.js
└── package.json
```

---

## 4. Database Models

The application uses MongoDB with two main models.

### Product Model

- name
- description
- price
- category
- imageUrl
- stock

### User Model

- name
- email
- passwordHash

User passwords are hashed before being stored in the database.

---

## 5. API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login and receive a JWT |

### Products

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | /api/products | Get all products | Public |
| GET | /api/products/:id | Get one product | Public |
| POST | /api/products | Create a product | JWT |
| PUT | /api/products/:id | Update a product | JWT |
| DELETE | /api/products/:id | Delete a product | JWT |

---

## 6. JWT Authentication

The application uses JSON Web Tokens (JWT) to protect selected API endpoints.

Authentication workflow:

1. The user registers an account.
2. The user logs in with email and password.
3. The backend verifies the credentials.
4. A JWT token is generated.
5. The client sends the token in the Authorization header.
6. The middleware verifies the token before allowing access to protected routes.

Authorization header format:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 7. OAuth 2.0 and API Security

OAuth 2.0 authentication can be configured using an external authentication provider.

The API also uses rate limiting to reduce excessive requests and protect authentication endpoints.

Recommended configuration:

- General API: 100 requests per 15 minutes.
- Login endpoint: 5 requests per 15 minutes.
- HTTP 429 is returned when the request limit is exceeded.

---

## 8. Installation and Setup

### Requirements

- Node.js
- MongoDB Community Server or MongoDB Atlas
- Visual Studio Code
- Postman or Thunder Client

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the backend folder

```bash
cd backend
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Configure environment variables

Create a `.env` file based on `.env.example`.

Example:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/roseline
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
CLIENT_ORIGIN=http://localhost:5173
```

### Step 5: Start the server

```bash
npm run dev
```

The API will be available at:

```text
http://https://roseline-finale-4.onrender.com/
```

### Step 6: Populate the database

If the seed script is available, run:

```bash
npm run seed
```

---

## 9. API Testing

The API can be tested using Postman or Thunder Client.

The tests include:

- User registration.
- User login.
- Duplicate email validation.
- Invalid login credentials.
- Retrieve all products.
- Retrieve a single product.
- Create a product with JWT.
- Update a product with JWT.
- Delete a product with JWT.
- Access protected routes without a token.
- Invalid token handling.
- Invalid product ID handling.
- Rate limiting tests.

Screenshots of the API tests are provided in the `docs/` folder.

---

## 10. Security

- Passwords are hashed before storage.
- JWT is used to protect selected API endpoints.
- Environment variables are used for sensitive configuration.
- The `.env` file must not be uploaded to GitHub.
- Rate limiting helps protect the API against excessive requests.

---

## 11. Conclusion

This project provides a REST API for the Roseline e-commerce application.

It demonstrates the use of Node.js, Express.js, MongoDB and JWT authentication to build a structured backend application.

The API is designed to communicate with a React frontend and can be extended with additional e-commerce features.

---

**Developed by Celine TACHEKORT**  
**ENSTA - WAMD - 2026/2027**
=======
# Roseline – E-Commerce (Frontend React + Backend REST API)

**Student name:** _Your Name Here_
**Module:** WAMD – ENSTA – SS/IA, First Semester 2026 – TD–TP 3

## Application description
Roseline is a flower shop e-commerce application. The React + Redux frontend (TD–TP 2) is in the repository root (`src/`). The backend (TD–TP 3) is in `backend/`: a REST API that stores products and users in MongoDB Atlas, handles registration/login with JWT, protects product management endpoints with JWT or OAuth2 access tokens, and applies rate limiting.

## Technologies used
- Frontend: React, Redux Toolkit, Vite
- Backend: Node.js, Express.js 5, MongoDB Atlas, Mongoose, bcryptjs, jsonwebtoken, express-rate-limit, cors, dotenv
- Tests: Postman / Thunder Client; OAuth 2.0 with Google

## Backend structure
```
backend/
├── config/db.js
├── models/            User.js, Product.js
├── controllers/       authController.js, productController.js
├── middleware/        authMiddleware.js, rateLimiter.js, errorHandler.js
├── routes/            authRoutes.js, productRoutes.js
├── app.js             Express app (CORS, limiter, routes, errors)
├── server.js          DB connection + server start
├── seed.js            Sample products (the 6 Roseline products)
├── postman/           Postman collection
├── screenshots/       Test screenshots
└── .env.example
```

## Database models
**Product**: `name` (String, required) · `description` (String) · `price` (Number ≥ 0, required) · `category` (String, required) · `imageUrl` (String) · `stock` (Number ≥ 0) · timestamps

**User**: `name` (String, required) · `email` (String, required, unique) · `passwordHash` (String, bcrypt) · timestamps

## API endpoints
| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | /api/auth/register | Register a new user | Public |
| POST | /api/auth/login | Login, returns a JWT (5 requests / 15 min / IP) | Public |
| GET | /api/products | List all products | Public |
| GET | /api/products/:id | Get one product | Public |
| POST | /api/products | Create a product | JWT or OAuth2 token |
| PUT | /api/products/:id | Update a product | JWT or OAuth2 token |
| DELETE | /api/products/:id | Delete a product | JWT or OAuth2 token |

Status codes: 200, 201, 400, 401, 404, 409, 429, 500. Errors use one format: `{ "success": false, "message": "..." }`.

## JWT authentication mechanism
1. `POST /api/auth/login` checks the email and compares the password with the stored bcrypt hash.
2. If valid, a JWT (payload: user id and email, signed with `JWT_SECRET`, lifetime `JWT_EXPIRES_IN`) is returned.
3. The client sends `Authorization: Bearer <JWT_TOKEN>` on protected requests.
4. `middleware/authMiddleware.js` extracts the token and verifies it. Valid → the request continues. Missing or invalid → `401 Unauthorized`.
5. The same middleware also accepts an **OAuth2 access token** issued by Google (checked against Google's tokeninfo endpoint and `GOOGLE_CLIENT_ID`).

The secret is only read from the `JWT_SECRET` environment variable.

## Rate limiting
- All `/api` routes: 100 requests / 15 minutes / IP
- `POST /api/auth/login`: 5 requests / 15 minutes / IP
- Exceeded → `429 Too Many Requests`

## Installation and running
```bash
# Backend
cd backend
npm install
cp .env.example .env      # then fill in your values
npm run seed              # insert the sample products
npm run dev               # http://https://roseline-finale-4.onrender.com/

# Frontend (optional, repository root)
npm install
npm run dev
```

## MongoDB and environment variables
1. Create a cluster on MongoDB Atlas.
2. Database Access → create a database user.
3. Network Access → Add Current IP Address.
4. Connect → Drivers → copy the connection string into `MONGODB_URI` (database name: `ecommerce`).
5. Generate a secret: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` and put it in `JWT_SECRET`.
6. For OAuth2, create a Google OAuth client and put its ID in `GOOGLE_CLIENT_ID`.

`.env` is excluded by `.gitignore`. Only `.env.example` (placeholders) is committed.

## OAuth 2.0 test (Postman / Thunder Client)
- Authorization URL: `https://accounts.google.com/o/oauth2/v2/auth`
- Token URL: `https://oauth2.googleapis.com/token`
- Flow: Authorization Code with PKCE, scope `openid email profile`
- Redirect URI: `https://oauth.pstmn.io/v1/callback` (registered in Google Cloud Console)
- Send the access token as `Authorization: Bearer <ACCESS_TOKEN>` to `POST /api/products`.
>>>>>>> Stashed changes
