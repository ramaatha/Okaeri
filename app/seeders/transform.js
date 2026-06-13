const fs = require("fs");

const raw = JSON.parse(fs.readFileSync("seeders/shopee-raw.json", "utf-8"));
const items = raw.data?.items || raw.data?.item_cards || [];

function detectCategory(name) {
  const n = name.toLowerCase();
  if (
    /snack|coklat|permen|biskuit|minuman|\bteh\b|kopi|makanan|\bmie\b|roti|cemilan|candy|chocolate/.test(
      n,
    )
  )
    return "Food & Beverage";
  if (
    /kabel|charger|earphone|headset|\busb\b|powerbank|speaker|bluetooth|elektronik|\bmouse\b|keyboard|laptop/.test(
      n,
    )
  )
    return "Digital Products";
  if (
    /skincare|makeup|lipstik|\blip\b|lotion|parfum|serum|\bsabun\b|sunscreen|toner|facial|vitamin|suplemen|kesehatan|foundation/.test(
      n,
    )
  )
    return "Health & Beauty";
  if (/sisir|rambut|\bhair\b|handuk|towel|cermin|\bmirror\b|waslap/.test(n))
    return "Household Items";
  if (
    /\btas\b|\bbag\b|dompet|wallet|kacamata|\btopi\b|\bjam\b|gelang|kalung|anting|sepatu|sendal|sandal|slipper|\brok\b|dress|pakaian|cincin|kaos/.test(
      n,
    )
  )
    return "Fashion Accessories";
  if (
    /bantal|guling|selimut|\brak\b|wadah|gantungan|keranjang|hanger|tirai|storage|organizer|dapur|piring|gelas|\bmug\b|sendok|garpu|tumbler|termos|\bbotol\b|bottle|insulated/.test(
      n,
    )
  )
    return "Household Items";
  return "Daily Life Products";
}

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .substring(0, 80);
}

const products = items.map((item, index) => {
  const name = item.name || "Unnamed Product";
  const price = Math.round((item.price || item.price_min || 0) / 100000);
  const imageBase = "https://cf.shopee.co.id/file/";
  const thumbnail = item.image ? `${imageBase}${item.image}` : "";
  const images = item.images
    ? item.images.map((img) => `${imageBase}${img}`)
    : [thumbnail];

  return {
    name,
    slug: `${slugify(name)}-${index}`,
    description: name,
    excerpt: name.substring(0, 100),
    price,
    category: detectCategory(name),
    tags: [
      detectCategory(name)
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/&/g, "and"),
    ],
    thumbnail,
    images,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
});

fs.writeFileSync(
  "seeders/shopee-products.json",
  JSON.stringify(products, null, 2),
);

console.log(`✅ Transformed ${products.length} products`);

const categories = {};
products.forEach((p) => {
  categories[p.category] = (categories[p.category] || 0) + 1;
});
console.log("\n📦 Per category:");
Object.entries(categories).forEach(([cat, count]) => {
  console.log(`   ${cat}: ${count} produk`);
});

console.log("\n🔍 Sample per category:");
const seen = new Set();
products.forEach((p) => {
  if (!seen.has(p.category)) {
    seen.add(p.category);
    console.log(`\n[${p.category}]`);
    console.log(`   ${p.name}`);
    console.log(`   → Rp ${p.price.toLocaleString("id-ID")}`);
  }
});

const dailyLife = products.filter((p) => p.category === "Daily Life Products");
console.log(`\n⚠️  Daily Life Products (perlu dicek manual):`);
dailyLife.slice(0, 10).forEach((p) => console.log(`   - ${p.name}`));
