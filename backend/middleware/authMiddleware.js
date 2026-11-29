const jwt = require("jsonwebtoken");

const unauthorized = (res, message) =>
  res.status(401).json({ success: false, message });

// Protects routes. Accepts our own JWT (from /api/auth/login)
// or an OAuth2 access token issued by Google (validated via tokeninfo).
module.exports = async function protect(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token)
    return unauthorized(res, "Missing or malformed Authorization header");

  // 1) Own JWT
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.id, email: payload.email, provider: "jwt" };
    return next();
  } catch (_) {
    /* not a valid app JWT -> try OAuth2 */
  }

  // 2) OAuth2 access token (Google)
  try {
    const r = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(token)}`
    );
    if (r.ok) {
      const info = await r.json();
      const expected = process.env.GOOGLE_CLIENT_ID;
      if (expected && (info.aud === expected || info.azp === expected)) {
        req.user = { email: info.email, sub: info.sub, provider: "google" };
        return next();
      }
    }
  } catch (_) {
    /* network error -> invalid */
  }

  return unauthorized(res, "Invalid or expired token");
};
