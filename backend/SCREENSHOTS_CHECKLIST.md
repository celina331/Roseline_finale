# Screenshots to take (Postman / Thunder Client)
Name them 01.png, 02.png... and put them in backend/screenshots (or attach in Classroom).

Setup: `npm run seed` then `npm run dev`. Import backend/postman/ecommerce-api.postman_collection.json and run in order.

## Authentication
- [ ] 01 Register new user -> 201
- [ ] 02 Register same email -> 409
- [ ] 03 Login valid -> 200 + token
- [ ] 04 Login invalid -> 401

## Products
- [ ] 05 GET /api/products -> 200
- [ ] 06 GET /api/products/:id -> 200
- [ ] 07 POST with token -> 201
- [ ] 08 PUT with token -> 200
- [ ] 09 DELETE with token -> 200

## Security / errors
- [ ] 10 POST without token -> 401
- [ ] 11 POST with invalid token -> 401
- [ ] 12 GET /api/products/123 -> 400
- [ ] 13 GET unknown valid id -> 404
- [ ] 14 POST invalid body -> 400

## OAuth2
- [ ] 15 Postman OAuth 2.0 config (Authorization tab, after "Get New Access Token")
- [ ] 16 POST /api/products with OAuth2 access token -> 201
- [ ] 17 Same request with bad/missing token -> 401

## Rate limiting (do LAST, it blocks you for 15 min; restart the server to reset)
- [ ] 18 POST /api/auth/login 6 times quickly -> the 6th returns 429
- [ ] 19 (optional) 101 GET /api/products via Runner -> 429

## MongoDB proof
- [ ] 20 Atlas Data Explorer: ecommerce.products and ecommerce.users (passwordHash visible, hashed)
