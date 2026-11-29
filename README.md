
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
http://localhost:5000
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
