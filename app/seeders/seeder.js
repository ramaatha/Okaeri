require("dotenv").config({ path: ".env.local" });
const { MongoClient } = require("mongodb");
const fs = require("fs");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.MONGODB_DB_NAME || "p3-gc02-rama-okaeri";

const raw = JSON.parse(
  fs.readFileSync("seeders/shopee-products.json", "utf-8"),
);

const products = raw.map((p, i) => ({
  ...p,
  createdAt: new Date(Date.now() - (raw.length - i) * 86400000),
  updatedAt: new Date(Date.now() - (raw.length - i) * 86400000),
}));

async function seed() {
  const client = new MongoClient(MONGODB_URI);
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    const db = client.db(DB_NAME);
    const collection = db.collection("products");

    await collection.deleteMany({});
    console.log("🗑️  Cleared existing products");

    const result = await collection.insertMany(products);
    console.log(`✅ Seeded ${result.insertedCount} products`);

    const cats = {};
    products.forEach((p) => {
      cats[p.category] = (cats[p.category] || 0) + 1;
    });
    console.log("\n📦 Per category:");
    Object.entries(cats).forEach(([c, n]) => console.log(`   ${c}: ${n}`));
  } catch (err) {
    console.error("❌ Seeding failed:", err);
  } finally {
    await client.close();
  }
}

seed();
