require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=85`;

const products = [
  { name: "Douceur Rosée", category: "Bouquets", price: 4500, imageUrl: img("photo-1490750967868-88aa4486c946"), description: "Un bouquet délicat aux nuances de rose.", stock: 20 },
  { name: "Jardin de Pivoines", category: "Bouquets", price: 6200, imageUrl: img("photo-1520763185298-1b434c919102"), description: "Des fleurs romantiques pour les beaux moments.", stock: 15 },
  { name: "Élégance Blanche", category: "Compositions", price: 5500, imageUrl: img("photo-1518895949257-7621c3c786d7"), description: "Une composition pure et intemporelle.", stock: 12 },
  { name: "Rêve Pastel", category: "Bouquets", price: 4800, imageUrl: img("photo-1455659817273-f96807779a8a"), description: "Un mélange tendre et lumineux.", stock: 18 },
  { name: "Fleurs de Bonheur", category: "Cadeaux", price: 7000, imageUrl: img("photo-1487530811176-3780de880c2d"), description: "Une belle attention à offrir à quelqu'un.", stock: 10 },
  { name: "Romance Éternelle", category: "Compositions", price: 8500, imageUrl: img("photo-1525310072745-f49212b5ac6d"), description: "Une création florale pleine de caractère.", stock: 8 },
];

(async () => {
await require("./config/db")();
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products into "${mongoose.connection.name}"`);
  await mongoose.disconnect();
})().catch((e) => {
  console.error("Seed failed:", e.message);
  process.exit(1);
});
