const { MongoClient } = require("mongodb");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = "p3-gc02-rama-db";

const products = [
  // ── STATIONERY (12 produk) ─────────────────────────────────────
  {
    name: "Spiral Notebook A5 Pastel Pink",
    slug: "spiral-notebook-a5-pastel-pink",
    description:
      "Notebook spiral premium dengan 200 halaman bergaris, cover tebal anti-air warna pastel pink. Cocok untuk journaling, catatan kuliah, atau daily planner. Kertas 80gsm halus dan tidak mudah tembus tinta. Dilengkapi elastic band penutup dan inner pocket untuk menyimpan dokumen kecil.",
    excerpt:
      "Notebook spiral 200 halaman, cover tebal anti-air, kertas 80gsm premium.",
    price: 45000,
    tags: ["stationery", "notebook", "journaling"],
    thumbnail: "https://loremflickr.com/400/400/notebook",
    images: [
      "https://loremflickr.com/400/400/notebook",
      "https://loremflickr.com/400/400/stationery",
      "https://loremflickr.com/400/400/journal",
    ],
    createdAt: new Date("2024-01-10T08:00:00.000Z"),
    updatedAt: new Date("2024-01-10T08:00:00.000Z"),
  },
  {
    name: "Gel Pen Set 10 Warna Pastel",
    slug: "gel-pen-set-10-warna-pastel",
    description:
      "Set 10 pulpen gel dengan tinta pastel yang lembut di mata. Tinta berbasis air, cepat kering, tidak mudah smear. Cocok untuk bullet journal, coloring, dan highlight catatan. Ujung 0.5mm untuk tulisan rapi dan presisi.",
    excerpt:
      "Set 10 gel pen warna pastel, tinta cepat kering, ujung 0.5mm presisi.",
    price: 55000,
    tags: ["stationery", "pen", "pastel"],
    thumbnail: "https://loremflickr.com/400/400/pen",
    images: [
      "https://loremflickr.com/400/400/pen",
      "https://loremflickr.com/400/400/stationery",
      "https://loremflickr.com/400/400/colorful",
    ],
    createdAt: new Date("2024-01-11T08:00:00.000Z"),
    updatedAt: new Date("2024-01-11T08:00:00.000Z"),
  },
  {
    name: "Washi Tape Set Floral 5pcs",
    slug: "washi-tape-set-floral-5pcs",
    description:
      "Set 5 washi tape motif floral dengan warna-warna cerah. Mudah ditempel dan dilepas tanpa meninggalkan bekas. Lebar 15mm, panjang 10m per roll. Ideal untuk dekorasi bullet journal, scrapbooking, dan gift wrapping.",
    excerpt:
      "Set 5 washi tape motif floral, mudah dilepas tanpa bekas, 10m per roll.",
    price: 38000,
    tags: ["stationery", "washi-tape", "craft"],
    thumbnail: "https://loremflickr.com/400/400/tape",
    images: [
      "https://loremflickr.com/400/400/tape",
      "https://loremflickr.com/400/400/craft",
      "https://loremflickr.com/400/400/stationery",
    ],
    createdAt: new Date("2024-01-12T08:00:00.000Z"),
    updatedAt: new Date("2024-01-12T08:00:00.000Z"),
  },
  {
    name: "Sticky Notes Pastel 4-Pack",
    slug: "sticky-notes-pastel-4pack",
    description:
      "Paket 4 blok sticky notes ukuran 75x75mm dengan warna pastel: pink, kuning, hijau, biru. Setiap blok berisi 80 lembar. Lem kuat namun mudah dilepas dan tidak merusak permukaan.",
    excerpt:
      "4 blok sticky notes pastel 75x75mm, 80 lembar per blok, lem mudah dilepas.",
    price: 28000,
    tags: ["stationery", "sticky-notes", "office"],
    thumbnail: "https://loremflickr.com/400/400/notes",
    images: [
      "https://loremflickr.com/400/400/notes",
      "https://loremflickr.com/400/400/stationery",
      "https://loremflickr.com/400/400/office",
    ],
    createdAt: new Date("2024-01-13T08:00:00.000Z"),
    updatedAt: new Date("2024-01-13T08:00:00.000Z"),
  },
  {
    name: "Highlighter Set Dual Tip 6 Warna",
    slug: "highlighter-set-dual-tip-6-warna",
    description:
      "Set 6 highlighter dengan dua ujung: chisel tip untuk highlight lebar dan fine tip untuk detail. Tinta berbasis air, tidak mudah kering, warna cerah namun tetap bisa dibaca di atasnya. Tidak tembus kertas tipis sekalipun.",
    excerpt:
      "6 highlighter dual tip, tinta berbasis air, warna cerah tidak tembus kertas.",
    price: 65000,
    tags: ["stationery", "highlighter", "study"],
    thumbnail: "https://loremflickr.com/400/400/highlighter",
    images: [
      "https://loremflickr.com/400/400/highlighter",
      "https://loremflickr.com/400/400/marker",
      "https://loremflickr.com/400/400/stationery",
    ],
    createdAt: new Date("2024-01-14T08:00:00.000Z"),
    updatedAt: new Date("2024-01-14T08:00:00.000Z"),
  },
  {
    name: "Weekly Planner Desk Pad A4",
    slug: "weekly-planner-desk-pad-a4",
    description:
      "Desk pad planner mingguan ukuran A4 dengan 52 lembar. Layout jelas dengan kolom hari, priority list, dan notes section. Setiap lembar bisa dilepas setelah seminggu berlalu. Kertas tebal 100gsm.",
    excerpt:
      "Desk pad planner mingguan A4, 52 lembar tear-off, layout lengkap priority list.",
    price: 72000,
    tags: ["stationery", "planner", "productivity"],
    thumbnail: "https://loremflickr.com/400/400/planner",
    images: [
      "https://loremflickr.com/400/400/planner",
      "https://loremflickr.com/400/400/desk",
      "https://loremflickr.com/400/400/office",
    ],
    createdAt: new Date("2024-01-15T08:00:00.000Z"),
    updatedAt: new Date("2024-01-15T08:00:00.000Z"),
  },
  {
    name: "Mechanical Pencil 0.5mm Premium",
    slug: "mechanical-pencil-05mm-premium",
    description:
      "Pensil mekanik premium dengan grip karet anti-selip. Isi ulang 0.5mm HB, dilengkapi penghapus di ujung dan sistem lead advance otomatis. Badan aluminium ringan namun kokoh untuk penggunaan intensif sehari-hari.",
    excerpt:
      "Pensil mekanik 0.5mm, grip karet anti-selip, badan aluminium, auto lead advance.",
    price: 48000,
    tags: ["stationery", "pencil", "drawing"],
    thumbnail: "https://loremflickr.com/400/400/pencil",
    images: [
      "https://loremflickr.com/400/400/pencil",
      "https://loremflickr.com/400/400/stationery",
      "https://loremflickr.com/400/400/school",
    ],
    createdAt: new Date("2024-01-16T08:00:00.000Z"),
    updatedAt: new Date("2024-01-16T08:00:00.000Z"),
  },
  {
    name: "Hardcover Journal Dot Grid B5",
    slug: "hardcover-journal-dot-grid-b5",
    description:
      "Journal hardcover ukuran B5 dengan halaman dot grid 200 lembar. Cover PU leather premium warna midnight navy. Dilengkapi ribbon bookmark, elastic band penutup, dan pocket di bagian belakang untuk dokumen.",
    excerpt:
      "Journal hardcover B5 dot grid PU leather, ribbon bookmark, elastic band, 200 lembar.",
    price: 125000,
    tags: ["stationery", "journal", "bullet-journal"],
    thumbnail: "https://loremflickr.com/400/400/journal",
    images: [
      "https://loremflickr.com/400/400/journal",
      "https://loremflickr.com/400/400/notebook",
      "https://loremflickr.com/400/400/book",
    ],
    createdAt: new Date("2024-01-17T08:00:00.000Z"),
    updatedAt: new Date("2024-01-17T08:00:00.000Z"),
  },
  {
    name: "Correction Tape Mini 5m",
    slug: "correction-tape-mini-5m",
    description:
      "Correction tape mini compact dengan pita koreksi 5 meter. Mudah dibawa dalam dompet atau pencil case. Hasil koreksi rata dan rapi, bisa langsung ditulis di atasnya tanpa menunggu kering.",
    excerpt:
      "Correction tape mini compact 5m, hasil rata rapi, bisa langsung ditulis.",
    price: 18000,
    tags: ["stationery", "correction", "school"],
    thumbnail: "https://loremflickr.com/400/400/correction",
    images: [
      "https://loremflickr.com/400/400/correction",
      "https://loremflickr.com/400/400/stationery",
      "https://loremflickr.com/400/400/office",
    ],
    createdAt: new Date("2024-01-18T08:00:00.000Z"),
    updatedAt: new Date("2024-01-18T08:00:00.000Z"),
  },
  {
    name: "Stamp Set Alphabet & Number",
    slug: "stamp-set-alphabet-number",
    description:
      "Set 36 pcs rubber stamp berisi huruf A-Z dan angka 0-9. Dilengkapi ink pad warna hitam premium. Cocok untuk personalisasi stationery, label buku, dan projek craft DIY.",
    excerpt:
      "Set 36 rubber stamp huruf A-Z dan angka 0-9, ink pad hitam premium.",
    price: 85000,
    tags: ["stationery", "stamp", "craft"],
    thumbnail: "https://loremflickr.com/400/400/stamp",
    images: [
      "https://loremflickr.com/400/400/stamp",
      "https://loremflickr.com/400/400/craft",
      "https://loremflickr.com/400/400/art",
    ],
    createdAt: new Date("2024-01-19T08:00:00.000Z"),
    updatedAt: new Date("2024-01-19T08:00:00.000Z"),
  },
  {
    name: "Pencil Case Canvas Pouch Large",
    slug: "pencil-case-canvas-pouch-large",
    description:
      "Tempat pensil kanvas berukuran besar dengan kapasitas muat 30+ alat tulis. Material canvas tebal, resleting dua jalur, tersedia dalam pilihan warna sage green, dusty rose, dan off-white.",
    excerpt:
      "Tempat pensil kanvas besar, muat 30+ alat tulis, resleting dua jalur.",
    price: 68000,
    tags: ["stationery", "pencil-case", "canvas"],
    thumbnail: "https://loremflickr.com/400/400/pouch",
    images: [
      "https://loremflickr.com/400/400/pouch",
      "https://loremflickr.com/400/400/bag",
      "https://loremflickr.com/400/400/stationery",
    ],
    createdAt: new Date("2024-01-20T08:00:00.000Z"),
    updatedAt: new Date("2024-01-20T08:00:00.000Z"),
  },
  {
    name: "Ruler Set 3-in-1 Transparent",
    slug: "ruler-set-3in1-transparent",
    description:
      "Set penggaris 3 pcs: penggaris lurus 30cm, segitiga 45°, dan segitiga 60°. Material akrilik transparan berkualitas tinggi, skala jelas anti-pudar. Cocok untuk teknik, arsitektur, dan kebutuhan sekolah.",
    excerpt:
      "Set penggaris 3pcs akrilik transparan: lurus 30cm + 2 segitiga, skala anti-pudar.",
    price: 32000,
    tags: ["stationery", "ruler", "school"],
    thumbnail: "https://loremflickr.com/400/400/ruler",
    images: [
      "https://loremflickr.com/400/400/ruler",
      "https://loremflickr.com/400/400/stationery",
      "https://loremflickr.com/400/400/school",
    ],
    createdAt: new Date("2024-01-21T08:00:00.000Z"),
    updatedAt: new Date("2024-01-21T08:00:00.000Z"),
  },

  // ── HOME & LIVING (12 produk) ──────────────────────────────────
  {
    name: "Scented Candle Vanilla Latte 150g",
    slug: "scented-candle-vanilla-latte-150g",
    description:
      "Lilin aromaterapi berbahan soy wax premium dengan wangi vanilla latte yang hangat dan menenangkan. Burn time hingga 35 jam, sumbu katun bebas racun. Hadir dalam gelas kaca bening yang estetik dan bisa digunakan kembali.",
    excerpt:
      "Soy wax candle vanilla latte 150g, burn time 35 jam, gelas kaca estetik.",
    price: 95000,
    tags: ["home-living", "candle", "aromatherapy"],
    thumbnail: "https://loremflickr.com/400/400/candle",
    images: [
      "https://loremflickr.com/400/400/candle",
      "https://loremflickr.com/400/400/aromatherapy",
      "https://loremflickr.com/400/400/home",
    ],
    createdAt: new Date("2024-02-01T08:00:00.000Z"),
    updatedAt: new Date("2024-02-01T08:00:00.000Z"),
  },
  {
    name: "Reed Diffuser Lavender 100ml",
    slug: "reed-diffuser-lavender-100ml",
    description:
      "Diffuser reed aroma lavender yang menyegarkan dan menenangkan. Botol kaca bening 100ml dengan 8 batang reed rotan. Aroma tahan lama hingga 60 hari. Ideal untuk kamar tidur dan ruang kerja.",
    excerpt:
      "Reed diffuser lavender 100ml, 8 batang reed, aroma tahan hingga 60 hari.",
    price: 110000,
    tags: ["home-living", "diffuser", "aromatherapy"],
    thumbnail: "https://loremflickr.com/400/400/diffuser",
    images: [
      "https://loremflickr.com/400/400/diffuser",
      "https://loremflickr.com/400/400/lavender",
      "https://loremflickr.com/400/400/home",
    ],
    createdAt: new Date("2024-02-02T08:00:00.000Z"),
    updatedAt: new Date("2024-02-02T08:00:00.000Z"),
  },
  {
    name: "Ceramic Mug Minimalist 350ml",
    slug: "ceramic-mug-minimalist-350ml",
    description:
      "Mug keramik minimalis berkapasitas 350ml dengan desain clean dan handle ergonomis. Tersedia dalam 5 warna: putih, hitam, sage green, dusty pink, dan baby blue. Microwave dan dishwasher safe.",
    excerpt:
      "Mug keramik 350ml minimalis, 5 pilihan warna, microwave & dishwasher safe.",
    price: 58000,
    tags: ["home-living", "mug", "ceramic"],
    thumbnail: "https://loremflickr.com/400/400/mug",
    images: [
      "https://loremflickr.com/400/400/mug",
      "https://loremflickr.com/400/400/ceramic",
      "https://loremflickr.com/400/400/kitchen",
    ],
    createdAt: new Date("2024-02-03T08:00:00.000Z"),
    updatedAt: new Date("2024-02-03T08:00:00.000Z"),
  },
  {
    name: "Throw Pillow Case Nordic 45x45cm",
    slug: "throw-pillow-case-nordic-45x45cm",
    description:
      "Sarung bantal dekorasi motif Nordic dengan bahan linen premium. Ukuran 45x45cm, resleting tersembunyi, tersedia dalam motif abstract lines, boho stripe, dan minimalist dots. Cuci dengan mesin aman.",
    excerpt:
      "Sarung bantal linen motif Nordic 45x45cm, resleting tersembunyi, 3 motif pilihan.",
    price: 75000,
    tags: ["home-living", "pillow", "nordic"],
    thumbnail: "https://loremflickr.com/400/400/pillow",
    images: [
      "https://loremflickr.com/400/400/pillow",
      "https://loremflickr.com/400/400/bedroom",
      "https://loremflickr.com/400/400/home",
    ],
    createdAt: new Date("2024-02-04T08:00:00.000Z"),
    updatedAt: new Date("2024-02-04T08:00:00.000Z"),
  },
  {
    name: "Succulent Pot Set Mini 3pcs",
    slug: "succulent-pot-set-mini-3pcs",
    description:
      "Set 3 pot mini keramik berglazer untuk succulent dan kaktus. Ukuran diameter 8cm, hadir dengan alas piring kecil. Tersedia dalam warna putih matte, terracotta, dan sage green. Lubang drainase di bawah.",
    excerpt:
      "Set 3 pot keramik mini berglazer untuk succulent, diameter 8cm, 3 warna pilihan.",
    price: 85000,
    tags: ["home-living", "pot", "plant"],
    thumbnail: "https://loremflickr.com/400/400/plant",
    images: [
      "https://loremflickr.com/400/400/plant",
      "https://loremflickr.com/400/400/succulent",
      "https://loremflickr.com/400/400/home",
    ],
    createdAt: new Date("2024-02-05T08:00:00.000Z"),
    updatedAt: new Date("2024-02-05T08:00:00.000Z"),
  },
  {
    name: "Storage Box Stackable S/M/L Set",
    slug: "storage-box-stackable-sml-set",
    description:
      "Set 3 kotak penyimpanan bertumpuk dalam 3 ukuran: S (15x10x8cm), M (20x15x10cm), L (25x20x12cm). Material PP tebal, tutup transparan, bisa dikunci. Ideal untuk kosmetik, stationery, dan aksesori.",
    excerpt:
      "Set 3 storage box stackable S/M/L, tutup transparan bisa dikunci, material PP tebal.",
    price: 145000,
    tags: ["home-living", "storage", "organizer"],
    thumbnail: "https://loremflickr.com/400/400/storage",
    images: [
      "https://loremflickr.com/400/400/storage",
      "https://loremflickr.com/400/400/organizer",
      "https://loremflickr.com/400/400/home",
    ],
    createdAt: new Date("2024-02-06T08:00:00.000Z"),
    updatedAt: new Date("2024-02-06T08:00:00.000Z"),
  },
  {
    name: "LED Fairy Lights 3m Warm White",
    slug: "led-fairy-lights-3m-warm-white",
    description:
      "Lampu hias LED 3 meter dengan 30 titik cahaya warm white. Baterai AA (included), tahan hingga 40 jam. Fleksibel untuk dekorasi kamar, meja, cermin, atau outdoor ringan.",
    excerpt:
      "Lampu hias LED 3m warm white, 30 titik cahaya, 40 jam, baterai included.",
    price: 48000,
    tags: ["home-living", "lighting", "decor"],
    thumbnail: "https://loremflickr.com/400/400/lights",
    images: [
      "https://loremflickr.com/400/400/lights",
      "https://loremflickr.com/400/400/decoration",
      "https://loremflickr.com/400/400/bedroom",
    ],
    createdAt: new Date("2024-02-07T08:00:00.000Z"),
    updatedAt: new Date("2024-02-07T08:00:00.000Z"),
  },
  {
    name: "Wooden Desk Organizer 5-Slot",
    slug: "wooden-desk-organizer-5slot",
    description:
      "Organizer meja dari kayu pinus natural dengan 5 slot: 2 slot vertikal untuk buku, 2 slot horizontal untuk alat tulis, 1 slot lebar untuk tablet atau laptop kecil. Natural finish, tidak dicat kimia.",
    excerpt:
      "Organizer meja kayu pinus 5 slot, natural finish, untuk buku dan alat tulis.",
    price: 165000,
    tags: ["home-living", "organizer", "wood"],
    thumbnail: "https://loremflickr.com/400/400/desk",
    images: [
      "https://loremflickr.com/400/400/desk",
      "https://loremflickr.com/400/400/wood",
      "https://loremflickr.com/400/400/office",
    ],
    createdAt: new Date("2024-02-08T08:00:00.000Z"),
    updatedAt: new Date("2024-02-08T08:00:00.000Z"),
  },
  {
    name: "Scented Candle Rose Garden 200g",
    slug: "scented-candle-rose-garden-200g",
    description:
      "Lilin aromaterapi soy wax premium beraroma rose garden yang romantis. Burn time 45 jam, dua sumbu katun. Dikemas dalam tin kaleng matte pink yang cantik dan bisa digunakan kembali sebagai tempat penyimpanan.",
    excerpt:
      "Soy candle rose garden 200g, burn time 45 jam, tin kaleng matte pink.",
    price: 120000,
    tags: ["home-living", "candle", "rose"],
    thumbnail: "https://loremflickr.com/400/400/rose",
    images: [
      "https://loremflickr.com/400/400/rose",
      "https://loremflickr.com/400/400/candle",
      "https://loremflickr.com/400/400/aromatherapy",
    ],
    createdAt: new Date("2024-02-09T08:00:00.000Z"),
    updatedAt: new Date("2024-02-09T08:00:00.000Z"),
  },
  {
    name: "Tumbler Double Wall 500ml Sage",
    slug: "tumbler-double-wall-500ml-sage",
    description:
      "Tumbler stainless steel double wall 500ml dalam warna sage green yang estetik. Menjaga minuman panas hingga 12 jam dan dingin hingga 24 jam. Anti-slip base, tutup anti-tumpah, bebas BPA.",
    excerpt:
      "Tumbler stainless 500ml sage green, panas 12 jam, dingin 24 jam, bebas BPA.",
    price: 175000,
    tags: ["home-living", "tumbler", "drinkware"],
    thumbnail: "https://loremflickr.com/400/400/tumbler",
    images: [
      "https://loremflickr.com/400/400/tumbler",
      "https://loremflickr.com/400/400/bottle",
      "https://loremflickr.com/400/400/kitchen",
    ],
    createdAt: new Date("2024-02-10T08:00:00.000Z"),
    updatedAt: new Date("2024-02-10T08:00:00.000Z"),
  },
  {
    name: "Photo Frame Collage 6-in-1 White",
    slug: "photo-frame-collage-6in1-white",
    description:
      "Bingkai foto kolase yang menampung 6 foto sekaligus. Frame putih minimalis dari material MDF premium. Ukuran keseluruhan 40x30cm, setiap slot foto 10x10cm. Dilengkapi hanger dan standing support.",
    excerpt:
      "Bingkai foto kolase 6 slot, MDF putih minimalis 40x30cm, hanger + standing support.",
    price: 115000,
    tags: ["home-living", "photo-frame", "decor"],
    thumbnail: "https://loremflickr.com/400/400/frame",
    images: [
      "https://loremflickr.com/400/400/frame",
      "https://loremflickr.com/400/400/photo",
      "https://loremflickr.com/400/400/decoration",
    ],
    createdAt: new Date("2024-02-11T08:00:00.000Z"),
    updatedAt: new Date("2024-02-11T08:00:00.000Z"),
  },
  {
    name: "Macrame Wall Hanging Boho",
    slug: "macrame-wall-hanging-boho",
    description:
      "Hiasan dinding macrame handmade dari tali katun alami. Ukuran 40x60cm dengan desain bohemian. Setiap produk unik dan dibuat satu per satu oleh pengrajin lokal Indonesia. Dilengkapi stik kayu untuk gantungan.",
    excerpt:
      "Macrame wall hanging handmade katun alami 40x60cm, desain bohemian, pengrajin lokal.",
    price: 185000,
    tags: ["home-living", "macrame", "handmade"],
    thumbnail: "https://loremflickr.com/400/400/macrame",
    images: [
      "https://loremflickr.com/400/400/macrame",
      "https://loremflickr.com/400/400/wall",
      "https://loremflickr.com/400/400/decoration",
    ],
    createdAt: new Date("2024-02-12T08:00:00.000Z"),
    updatedAt: new Date("2024-02-12T08:00:00.000Z"),
  },

  // ── BEAUTY & PERSONAL CARE (9 produk) ─────────────────────────
  {
    name: "Face Mask Sheet Aloe Vera 5pcs",
    slug: "face-mask-sheet-aloe-vera-5pcs",
    description:
      "Set 5 masker wajah sheet dengan ekstrak aloe vera untuk hidrasi intensif. Formula bebas alkohol dan paraben, cocok untuk semua jenis kulit termasuk kulit sensitif. Gunakan 15-20 menit untuk hasil optimal.",
    excerpt:
      "Sheet mask aloe vera 5pcs, hidrasi intensif, bebas alkohol & paraben, untuk semua kulit.",
    price: 55000,
    tags: ["beauty", "skincare", "mask"],
    thumbnail: "https://loremflickr.com/400/400/skincare",
    images: [
      "https://loremflickr.com/400/400/skincare",
      "https://loremflickr.com/400/400/beauty",
      "https://loremflickr.com/400/400/mask",
    ],
    createdAt: new Date("2024-03-01T08:00:00.000Z"),
    updatedAt: new Date("2024-03-01T08:00:00.000Z"),
  },
  {
    name: "Lip Balm SPF30 Vanilla 4.5g",
    slug: "lip-balm-spf30-vanilla-45g",
    description:
      "Lip balm moisturizing dengan perlindungan SPF30. Formula dengan shea butter, vitamin E, dan ekstrak vanilla. Melembapkan sekaligus melindungi bibir dari UV. Tekstur ringan tidak lengket untuk pemakaian sehari-hari.",
    excerpt:
      "Lip balm SPF30 vanilla, shea butter + vitamin E, tidak lengket, pelindung UV.",
    price: 38000,
    tags: ["beauty", "lip-care", "spf"],
    thumbnail: "https://loremflickr.com/400/400/lipbalm",
    images: [
      "https://loremflickr.com/400/400/lipbalm",
      "https://loremflickr.com/400/400/beauty",
      "https://loremflickr.com/400/400/skincare",
    ],
    createdAt: new Date("2024-03-02T08:00:00.000Z"),
    updatedAt: new Date("2024-03-02T08:00:00.000Z"),
  },
  {
    name: "Hair Claw Clip Set Resin 4pcs",
    slug: "hair-claw-clip-set-resin-4pcs",
    description:
      "Set 4 claw clip berbahan resin acetate premium berkualitas tinggi. Tersedia dalam set warna: tortoise, clear, dusty pink, dan sage. Pegangan kuat, tidak slip, ramah rambut tanpa meninggalkan bekas tekukan.",
    excerpt:
      "Set 4 claw clip resin acetate premium, tidak slip, ramah rambut, 4 warna estetik.",
    price: 68000,
    tags: ["beauty", "hair-accessories", "resin"],
    thumbnail: "https://loremflickr.com/400/400/hairclip",
    images: [
      "https://loremflickr.com/400/400/hairclip",
      "https://loremflickr.com/400/400/accessories",
      "https://loremflickr.com/400/400/beauty",
    ],
    createdAt: new Date("2024-03-03T08:00:00.000Z"),
    updatedAt: new Date("2024-03-03T08:00:00.000Z"),
  },
  {
    name: "Makeup Brush Set 7pcs Rose Gold",
    slug: "makeup-brush-set-7pcs-rose-gold",
    description:
      "Set 7 kuas makeup dengan handle rose gold metalik dan bulu sintetis lembut hypoallergenic. Meliputi foundation, powder, blush, contour, eyeshadow (2pcs), dan blending brush. Dilengkapi pouch penyimpanan premium.",
    excerpt:
      "Set 7 kuas makeup handle rose gold, bulu sintetis lembut hypoallergenic, dengan pouch.",
    price: 145000,
    tags: ["beauty", "makeup", "brush"],
    thumbnail: "https://loremflickr.com/400/400/makeup",
    images: [
      "https://loremflickr.com/400/400/makeup",
      "https://loremflickr.com/400/400/brush",
      "https://loremflickr.com/400/400/beauty",
    ],
    createdAt: new Date("2024-03-04T08:00:00.000Z"),
    updatedAt: new Date("2024-03-04T08:00:00.000Z"),
  },
  {
    name: "Body Lotion Sakura Extract 200ml",
    slug: "body-lotion-sakura-extract-200ml",
    description:
      "Losion tubuh dengan ekstrak sakura Jepang yang melembapkan dan mencerahkan kulit. Formula ringan cepat meresap, wangi sakura yang lembut tahan lama sepanjang hari. Cocok untuk penggunaan sehari-hari.",
    excerpt:
      "Body lotion sakura 200ml, ekstrak sakura Jepang, cepat meresap, wangi tahan lama.",
    price: 78000,
    tags: ["beauty", "body-care", "lotion"],
    thumbnail: "https://loremflickr.com/400/400/lotion",
    images: [
      "https://loremflickr.com/400/400/lotion",
      "https://loremflickr.com/400/400/skincare",
      "https://loremflickr.com/400/400/beauty",
    ],
    createdAt: new Date("2024-03-05T08:00:00.000Z"),
    updatedAt: new Date("2024-03-05T08:00:00.000Z"),
  },
  {
    name: "Jade Roller & Gua Sha Set",
    slug: "jade-roller-gua-sha-set",
    description:
      "Set jade roller dual end dan gua sha dari batu jade alami. Membantu meningkatkan sirkulasi darah, mengurangi puffiness, dan mengencangkan kulit wajah. Disertai pouch penyimpanan beludru.",
    excerpt:
      "Jade roller & gua sha batu jade alami, kurangi puffiness, tingkatkan sirkulasi.",
    price: 125000,
    tags: ["beauty", "skincare", "jade"],
    thumbnail: "https://loremflickr.com/400/400/jade",
    images: [
      "https://loremflickr.com/400/400/jade",
      "https://loremflickr.com/400/400/skincare",
      "https://loremflickr.com/400/400/beauty",
    ],
    createdAt: new Date("2024-03-06T08:00:00.000Z"),
    updatedAt: new Date("2024-03-06T08:00:00.000Z"),
  },
  {
    name: "Perfume Body Mist Cherry Blossom 150ml",
    slug: "perfume-body-mist-cherry-blossom-150ml",
    description:
      "Body mist dengan aroma cherry blossom yang segar dan feminin. Formula ringan cocok untuk daily use, tahan 4-6 jam. Botol spray 150ml dengan desain floral yang cantik dan travel-friendly.",
    excerpt:
      "Body mist cherry blossom 150ml, segar feminin, tahan 4-6 jam, travel-friendly.",
    price: 88000,
    tags: ["beauty", "fragrance", "body-mist"],
    thumbnail: "https://loremflickr.com/400/400/perfume",
    images: [
      "https://loremflickr.com/400/400/perfume",
      "https://loremflickr.com/400/400/fragrance",
      "https://loremflickr.com/400/400/beauty",
    ],
    createdAt: new Date("2024-03-07T08:00:00.000Z"),
    updatedAt: new Date("2024-03-07T08:00:00.000Z"),
  },
  {
    name: "Nail Polish Set Nude 6 Warna",
    slug: "nail-polish-set-nude-6-warna",
    description:
      "Set 6 kutek warna nude yang elegan dan profesional. Formula long-lasting hingga 7 hari, cepat kering dalam 60 detik, bebas toluene, formaldehyde, dan DBP (3-free formula). Gradient dari milky white hingga deep mocha.",
    excerpt:
      "Set 6 kutek nude long-lasting 7 hari, cepat kering 60 detik, 3-free formula.",
    price: 95000,
    tags: ["beauty", "nail", "nude"],
    thumbnail: "https://loremflickr.com/400/400/nailpolish",
    images: [
      "https://loremflickr.com/400/400/nailpolish",
      "https://loremflickr.com/400/400/nail",
      "https://loremflickr.com/400/400/beauty",
    ],
    createdAt: new Date("2024-03-08T08:00:00.000Z"),
    updatedAt: new Date("2024-03-08T08:00:00.000Z"),
  },
  {
    name: "Skincare Mini Fridge 4L Pink",
    slug: "skincare-mini-fridge-4l-pink",
    description:
      "Mini kulkas khusus untuk menyimpan produk skincare dalam suhu optimal 5-15°C. Kapasitas 4 liter, desain portable dengan handle, warna pink pastel. USB powered dan senyap saat beroperasi.",
    excerpt:
      "Mini fridge skincare 4L pink, suhu 5-15°C, portable USB powered, senyap.",
    price: 385000,
    tags: ["beauty", "skincare", "fridge"],
    thumbnail: "https://loremflickr.com/400/400/fridge",
    images: [
      "https://loremflickr.com/400/400/fridge",
      "https://loremflickr.com/400/400/skincare",
      "https://loremflickr.com/400/400/beauty",
    ],
    createdAt: new Date("2024-03-09T08:00:00.000Z"),
    updatedAt: new Date("2024-03-09T08:00:00.000Z"),
  },

  // ── ACCESSORIES (9 produk) ─────────────────────────────────────
  {
    name: "Canvas Tote Bag Natural Oversized",
    slug: "canvas-tote-bag-natural-oversized",
    description:
      "Tote bag kanvas oversized dari bahan 12oz cotton canvas yang kuat dan tahan lama. Ukuran 40x45cm, handle panjang bisa disandang, tersedia motif minimal quote dan polos. Inner pocket untuk HP.",
    excerpt:
      "Tote bag kanvas oversized 40x45cm, cotton 12oz, handle panjang, inner pocket.",
    price: 88000,
    tags: ["accessories", "bag", "canvas"],
    thumbnail: "https://loremflickr.com/400/400/tote",
    images: [
      "https://loremflickr.com/400/400/tote",
      "https://loremflickr.com/400/400/bag",
      "https://loremflickr.com/400/400/canvas",
    ],
    createdAt: new Date("2024-04-01T08:00:00.000Z"),
    updatedAt: new Date("2024-04-01T08:00:00.000Z"),
  },
  {
    name: "Lanyard ID Card Holder Aesthetic",
    slug: "lanyard-id-card-holder-aesthetic",
    description:
      "Lanyard untuk ID card dengan bahan polyester premium dan card holder akrilik transparan. Tersedia motif: pastel stripe, cherry, dan daisy. Panjang tali 45cm, sistem klik mudah dilepas.",
    excerpt:
      "Lanyard ID card polyester premium, holder akrilik transparan, motif aesthetic cute.",
    price: 35000,
    tags: ["accessories", "lanyard", "aesthetic"],
    thumbnail: "https://loremflickr.com/400/400/lanyard",
    images: [
      "https://loremflickr.com/400/400/lanyard",
      "https://loremflickr.com/400/400/accessories",
      "https://loremflickr.com/400/400/cute",
    ],
    createdAt: new Date("2024-04-02T08:00:00.000Z"),
    updatedAt: new Date("2024-04-02T08:00:00.000Z"),
  },
  {
    name: "Phone Case Clear Floral",
    slug: "phone-case-clear-floral",
    description:
      "Casing HP transparan dengan motif floral yang cantik. Material TPU soft case anti-kuning, sudut tebal anti-bentur, akurasi port sempurna. Tersedia untuk berbagai model iPhone dan Samsung Galaxy.",
    excerpt:
      "Soft case transparan motif floral, anti-kuning, sudut tebal anti-bentur.",
    price: 55000,
    tags: ["accessories", "phone-case", "floral"],
    thumbnail: "https://loremflickr.com/400/400/phonecase",
    images: [
      "https://loremflickr.com/400/400/phonecase",
      "https://loremflickr.com/400/400/phone",
      "https://loremflickr.com/400/400/accessories",
    ],
    createdAt: new Date("2024-04-03T08:00:00.000Z"),
    updatedAt: new Date("2024-04-03T08:00:00.000Z"),
  },
  {
    name: "Keychain Charm Plush Mini",
    slug: "keychain-charm-plush-mini",
    description:
      "Gantungan kunci charm berbentuk boneka plush mini lucu. Tersedia karakter: beruang, kelinci, kucing, dan panda. Ukuran 8cm, bahan bulu lembut premium, ring metal stainless anti-karat.",
    excerpt:
      "Gantungan kunci plush mini 8cm, 4 karakter lucu, bulu lembut, ring stainless.",
    price: 28000,
    tags: ["accessories", "keychain", "plush"],
    thumbnail: "https://loremflickr.com/400/400/keychain",
    images: [
      "https://loremflickr.com/400/400/keychain",
      "https://loremflickr.com/400/400/cute",
      "https://loremflickr.com/400/400/accessories",
    ],
    createdAt: new Date("2024-04-04T08:00:00.000Z"),
    updatedAt: new Date("2024-04-04T08:00:00.000Z"),
  },
  {
    name: "Sunglasses Retro Square UV400",
    slug: "sunglasses-retro-square-uv400",
    description:
      "Kacamata hitam frame retro square dengan lensa UV400 perlindungan penuh. Frame material TR90 ringan dan fleksibel, tersedia dalam warna black, tortoise, dan transparent. Cocok untuk semua bentuk wajah.",
    excerpt:
      "Kacamata hitam retro square UV400, frame TR90 ringan & fleksibel, 3 pilihan warna.",
    price: 135000,
    tags: ["accessories", "sunglasses", "retro"],
    thumbnail: "https://loremflickr.com/400/400/sunglasses",
    images: [
      "https://loremflickr.com/400/400/sunglasses",
      "https://loremflickr.com/400/400/fashion",
      "https://loremflickr.com/400/400/accessories",
    ],
    createdAt: new Date("2024-04-05T08:00:00.000Z"),
    updatedAt: new Date("2024-04-05T08:00:00.000Z"),
  },
  {
    name: "Scrunchie Set Satin 5pcs",
    slug: "scrunchie-set-satin-5pcs",
    description:
      "Set 5 scrunchie satin lembut yang tidak merusak rambut atau meninggalkan bekas tekukan. Warna pastel: baby pink, lilac, sage green, cream, dan dusty blue. Elastis kuat tahan lama.",
    excerpt:
      "Set 5 scrunchie satin pastel, tidak merusak rambut, warna elegan, elastis kuat.",
    price: 42000,
    tags: ["accessories", "hair", "scrunchie"],
    thumbnail: "https://loremflickr.com/400/400/scrunchie",
    images: [
      "https://loremflickr.com/400/400/scrunchie",
      "https://loremflickr.com/400/400/hair",
      "https://loremflickr.com/400/400/accessories",
    ],
    createdAt: new Date("2024-04-06T08:00:00.000Z"),
    updatedAt: new Date("2024-04-06T08:00:00.000Z"),
  },
  {
    name: "Mini Crossbody Bag PU Leather",
    slug: "mini-crossbody-bag-pu-leather",
    description:
      "Tas selempang mini dari PU leather berkualitas tinggi. Ukuran 18x13x6cm, satu main compartment dengan inner pocket, tali adjustable 80-120cm. Tersedia warna cream, black, dan caramel.",
    excerpt:
      "Tas selempang mini PU leather 18x13cm, inner pocket, tali adjustable, 3 warna.",
    price: 195000,
    tags: ["accessories", "bag", "crossbody"],
    thumbnail: "https://loremflickr.com/400/400/crossbody",
    images: [
      "https://loremflickr.com/400/400/crossbody",
      "https://loremflickr.com/400/400/bag",
      "https://loremflickr.com/400/400/fashion",
    ],
    createdAt: new Date("2024-04-07T08:00:00.000Z"),
    updatedAt: new Date("2024-04-07T08:00:00.000Z"),
  },
  {
    name: "Enamel Pin Set Aesthetic 6pcs",
    slug: "enamel-pin-set-aesthetic-6pcs",
    description:
      "Set 6 pin enamel hard dengan desain aesthetic: kamera, tanaman, matahari, bulan, bintang, dan bunga. Material metal brass dengan cat enamel tahan lama. Cocok untuk tas, jaket, atau topi.",
    excerpt:
      "Set 6 enamel pin aesthetic brass, cat enamel tahan lama, untuk tas dan jaket.",
    price: 72000,
    tags: ["accessories", "pin", "enamel"],
    thumbnail: "https://loremflickr.com/400/400/pin",
    images: [
      "https://loremflickr.com/400/400/pin",
      "https://loremflickr.com/400/400/accessories",
      "https://loremflickr.com/400/400/cute",
    ],
    createdAt: new Date("2024-04-08T08:00:00.000Z"),
    updatedAt: new Date("2024-04-08T08:00:00.000Z"),
  },
  {
    name: "Wallet Minimalist Slim Card Holder",
    slug: "wallet-minimalist-slim-card-holder",
    description:
      "Dompet minimalis tipis dengan kapasitas 8 kartu dan 1 slot uang. Material genuine leather, jahitan rapi, tersedia warna hitam, cokelat, dan tan. RFID blocking untuk keamanan kartu.",
    excerpt:
      "Dompet slim genuine leather, 8 slot kartu, RFID blocking, 3 pilihan warna.",
    price: 155000,
    tags: ["accessories", "wallet", "leather"],
    thumbnail: "https://loremflickr.com/400/400/wallet",
    images: [
      "https://loremflickr.com/400/400/wallet",
      "https://loremflickr.com/400/400/leather",
      "https://loremflickr.com/400/400/accessories",
    ],
    createdAt: new Date("2024-04-09T08:00:00.000Z"),
    updatedAt: new Date("2024-04-09T08:00:00.000Z"),
  },

  // ── TECH ACCESSORIES (8 produk) ───────────────────────────────
  {
    name: "Cable Organizer Pouch Travel",
    slug: "cable-organizer-pouch-travel",
    description:
      "Pouch organizer kabel perjalanan dengan 12 slot elastis dan 2 ritsleting. Material canvas water-resistant, ukuran 22x15cm. Muat charger, earphone, power bank kecil, dan aksesoris elektronik lainnya.",
    excerpt:
      "Pouch organizer kabel travel 12 slot, canvas water-resistant, 22x15cm.",
    price: 78000,
    tags: ["tech", "organizer", "travel"],
    thumbnail: "https://loremflickr.com/400/400/cable",
    images: [
      "https://loremflickr.com/400/400/cable",
      "https://loremflickr.com/400/400/organizer",
      "https://loremflickr.com/400/400/tech",
    ],
    createdAt: new Date("2024-05-01T08:00:00.000Z"),
    updatedAt: new Date("2024-05-01T08:00:00.000Z"),
  },
  {
    name: "Wireless Charging Pad 15W Slim",
    slug: "wireless-charging-pad-15w-slim",
    description:
      "Charging pad wireless 15W kompatibel dengan semua perangkat Qi-enabled. Desain slim hanya 7mm, permukaan anti-slip, LED indikator charging. Kabel USB-C 1m dan adaptor disertakan dalam paket.",
    excerpt:
      "Wireless charger 15W Qi, slim 7mm, anti-slip, LED indikator, USB-C included.",
    price: 165000,
    tags: ["tech", "charger", "wireless"],
    thumbnail: "https://loremflickr.com/400/400/charger",
    images: [
      "https://loremflickr.com/400/400/charger",
      "https://loremflickr.com/400/400/tech",
      "https://loremflickr.com/400/400/gadget",
    ],
    createdAt: new Date("2024-05-02T08:00:00.000Z"),
    updatedAt: new Date("2024-05-02T08:00:00.000Z"),
  },
  {
    name: "Laptop Sleeve 13 inch Felt Grey",
    slug: "laptop-sleeve-13-inch-felt-grey",
    description:
      "Sleeve laptop 13 inch dari bahan felt premium warna abu-abu. Lapisan dalam lembut microfiber untuk perlindungan layar maksimal, ritsleting dua jalur halus, handle samping untuk mudah dibawa.",
    excerpt:
      "Sleeve laptop 13 inch felt grey, lapisan microfiber lembut, ritsleting dua jalur.",
    price: 145000,
    tags: ["tech", "laptop", "sleeve"],
    thumbnail: "https://loremflickr.com/400/400/laptop",
    images: [
      "https://loremflickr.com/400/400/laptop",
      "https://loremflickr.com/400/400/tech",
      "https://loremflickr.com/400/400/sleeve",
    ],
    createdAt: new Date("2024-05-03T08:00:00.000Z"),
    updatedAt: new Date("2024-05-03T08:00:00.000Z"),
  },
  {
    name: "USB Hub 4-Port USB-A 3.0",
    slug: "usb-hub-4port-usba-30",
    description:
      "USB hub compact dengan 4 port USB-A 3.0, transfer speed hingga 5Gbps. Plug-and-play tanpa perlu install driver. Kabel 30cm fleksibel, kompatibel dengan Windows, Mac, dan Linux.",
    excerpt:
      "USB hub 4 port USB-A 3.0, 5Gbps, plug-and-play, kompatibel semua OS.",
    price: 88000,
    tags: ["tech", "usb-hub", "peripheral"],
    thumbnail: "https://loremflickr.com/400/400/usb",
    images: [
      "https://loremflickr.com/400/400/usb",
      "https://loremflickr.com/400/400/tech",
      "https://loremflickr.com/400/400/gadget",
    ],
    createdAt: new Date("2024-05-04T08:00:00.000Z"),
    updatedAt: new Date("2024-05-04T08:00:00.000Z"),
  },
  {
    name: "Phone Stand Adjustable Aluminum",
    slug: "phone-stand-adjustable-aluminum",
    description:
      "Stand HP dari aluminium premium yang dapat diatur kemiringannya 0-90°. Kompatibel dengan semua ukuran smartphone dan tablet hingga 10 inch. Base anti-slip berat, foldable untuk portabilitas.",
    excerpt:
      "Stand HP aluminium adjustable 0-90°, foldable, cocok untuk HP dan tablet 10 inch.",
    price: 95000,
    tags: ["tech", "phone-stand", "aluminum"],
    thumbnail: "https://loremflickr.com/400/400/phonestand",
    images: [
      "https://loremflickr.com/400/400/phonestand",
      "https://loremflickr.com/400/400/tech",
      "https://loremflickr.com/400/400/desk",
    ],
    createdAt: new Date("2024-05-05T08:00:00.000Z"),
    updatedAt: new Date("2024-05-05T08:00:00.000Z"),
  },
  {
    name: "Earphone Case Hard Shell",
    slug: "earphone-case-hard-shell",
    description:
      "Case keras untuk menyimpan earphone TWS dan aksesoris kecil. Material EVA hard shell tahan benturan, interior mesh pocket, ukuran 12x8x4cm. Tersedia warna hitam, putih, dan pink.",
    excerpt:
      "Case earphone EVA hard shell anti-bentur, mesh pocket, 12x8x4cm, 3 warna.",
    price: 45000,
    tags: ["tech", "earphone-case", "portable"],
    thumbnail: "https://loremflickr.com/400/400/earphone",
    images: [
      "https://loremflickr.com/400/400/earphone",
      "https://loremflickr.com/400/400/tech",
      "https://loremflickr.com/400/400/gadget",
    ],
    createdAt: new Date("2024-05-06T08:00:00.000Z"),
    updatedAt: new Date("2024-05-06T08:00:00.000Z"),
  },
  {
    name: "Mouse Pad XL Aesthetic Floral",
    slug: "mouse-pad-xl-aesthetic-floral",
    description:
      "Mouse pad XL ukuran 80x40cm dengan motif floral aesthetic. Permukaan tekstur halus untuk presisi mouse, base karet anti-slip tebal 4mm. Tepi dijahit rapi agar tidak mudah mengelupas.",
    excerpt:
      "Mouse pad XL 80x40cm motif floral, permukaan halus, base karet anti-slip 4mm.",
    price: 85000,
    tags: ["tech", "mouse-pad", "aesthetic"],
    thumbnail: "https://loremflickr.com/400/400/mousepad",
    images: [
      "https://loremflickr.com/400/400/mousepad",
      "https://loremflickr.com/400/400/desk",
      "https://loremflickr.com/400/400/tech",
    ],
    createdAt: new Date("2024-05-07T08:00:00.000Z"),
    updatedAt: new Date("2024-05-07T08:00:00.000Z"),
  },
  {
    name: "Power Bank 10000mAh Slim Pastel",
    slug: "power-bank-10000mah-slim-pastel",
    description:
      "Power bank 10000mAh dengan desain slim 13mm dan warna pastel yang estetik. Dual output USB-A + USB-C, input micro USB dan USB-C. LED indikator 4 level, sertifikasi keamanan internasional.",
    excerpt:
      "Power bank 10000mAh slim 13mm, dual output USB-A+C, warna pastel, LED indikator.",
    price: 245000,
    tags: ["tech", "power-bank", "portable"],
    thumbnail: "https://loremflickr.com/400/400/powerbank",
    images: [
      "https://loremflickr.com/400/400/powerbank",
      "https://loremflickr.com/400/400/tech",
      "https://loremflickr.com/400/400/gadget",
    ],
    createdAt: new Date("2024-05-08T08:00:00.000Z"),
    updatedAt: new Date("2024-05-08T08:00:00.000Z"),
  },

  // ── TOYS & COLLECTIBLES (9 produk) ────────────────────────────
  {
    name: "Blind Box Figure Series Mystery",
    slug: "blind-box-figure-series-mystery",
    description:
      "Blind box figure collectible dengan 12 karakter berbeda per series plus 1 secret character. Tinggi 8cm, material PVC premium, cat halus detail tinggi. Setiap box dibungkus tanpa info karakter — full mystery!",
    excerpt:
      "Blind box collectible 12+1 karakter secret, PVC premium 8cm, full mystery.",
    price: 95000,
    tags: ["toys", "blind-box", "collectible"],
    thumbnail: "https://loremflickr.com/400/400/toys",
    images: [
      "https://loremflickr.com/400/400/toys",
      "https://loremflickr.com/400/400/figure",
      "https://loremflickr.com/400/400/collectible",
    ],
    createdAt: new Date("2024-06-01T08:00:00.000Z"),
    updatedAt: new Date("2024-06-01T08:00:00.000Z"),
  },
  {
    name: "Plush Keychain Character 15cm",
    slug: "plush-keychain-character-15cm",
    description:
      "Boneka plush gantungan kunci karakter cute setinggi 15cm. Tersedia berbagai karakter: beruang astronot, kucing sushi, kelinci boba, dan panda chef. Bahan bulu lembut premium, mata safety, ring stainless.",
    excerpt:
      "Plush keychain karakter cute 15cm, bulu lembut premium, mata safety, ring stainless.",
    price: 65000,
    tags: ["toys", "plush", "keychain"],
    thumbnail: "https://loremflickr.com/400/400/plush",
    images: [
      "https://loremflickr.com/400/400/plush",
      "https://loremflickr.com/400/400/cute",
      "https://loremflickr.com/400/400/toys",
    ],
    createdAt: new Date("2024-06-02T08:00:00.000Z"),
    updatedAt: new Date("2024-06-02T08:00:00.000Z"),
  },
  {
    name: "Mini Puzzle 500pcs Landscape",
    slug: "mini-puzzle-500pcs-landscape",
    description:
      "Mini puzzle 500 pcs dengan gambar pemandangan alam: hutan musim gugur, pantai tropis, atau pegunungan bersalju (tersedia 3 varian). Ukuran puzzle jadi 38x52cm. Kertas tebal anti-slip, potongan presisi.",
    excerpt:
      "Mini puzzle 500pcs pemandangan alam, 3 varian, ukuran jadi 38x52cm, potongan presisi.",
    price: 72000,
    tags: ["toys", "puzzle", "hobby"],
    thumbnail: "https://loremflickr.com/400/400/puzzle",
    images: [
      "https://loremflickr.com/400/400/puzzle",
      "https://loremflickr.com/400/400/landscape",
      "https://loremflickr.com/400/400/toys",
    ],
    createdAt: new Date("2024-06-03T08:00:00.000Z"),
    updatedAt: new Date("2024-06-03T08:00:00.000Z"),
  },
  {
    name: "DIY Resin Art Kit Beginner",
    slug: "diy-resin-art-kit-beginner",
    description:
      "Kit lengkap untuk membuat karya resin art. Isi: resin epoxy 200ml, 10 pigmen warna, 5 cetakan silikon, sarung tangan, dan buku panduan. Cocok untuk pemula yang ingin membuat perhiasan dan dekorasi resin.",
    excerpt:
      "Kit resin art lengkap: epoxy 200ml, 10 pigmen, 5 cetakan silikon, panduan lengkap.",
    price: 175000,
    tags: ["toys", "craft", "diy"],
    thumbnail: "https://loremflickr.com/400/400/resin",
    images: [
      "https://loremflickr.com/400/400/resin",
      "https://loremflickr.com/400/400/craft",
      "https://loremflickr.com/400/400/art",
    ],
    createdAt: new Date("2024-06-04T08:00:00.000Z"),
    updatedAt: new Date("2024-06-04T08:00:00.000Z"),
  },
  {
    name: "Acrylic Standee Photocard Holder",
    slug: "acrylic-standee-photocard-holder",
    description:
      "Display holder akrilik untuk photocard, polaroid, dan foto. Tersedia ukuran S (6x9cm) dan M (8x12cm). Material akrilik crystal clear tebal 3mm, base stabil, desain minimalis yang tidak memakan tempat.",
    excerpt:
      "Akrilik standee photocard holder crystal clear 3mm, tersedia S & M, base stabil.",
    price: 35000,
    tags: ["toys", "acrylic", "kpop"],
    thumbnail: "https://loremflickr.com/400/400/acrylic",
    images: [
      "https://loremflickr.com/400/400/acrylic",
      "https://loremflickr.com/400/400/display",
      "https://loremflickr.com/400/400/collectible",
    ],
    createdAt: new Date("2024-06-05T08:00:00.000Z"),
    updatedAt: new Date("2024-06-05T08:00:00.000Z"),
  },
  {
    name: "Playing Cards Premium Aesthetic",
    slug: "playing-cards-premium-aesthetic",
    description:
      "Kartu remi premium dengan desain ilustrasi aesthetic modern. 54 kartu lengkap termasuk 2 joker, finishing UV glossy, material kartu tebal anti-tekuk. Dikemas dalam kotak tin yang bisa dikoleksi.",
    excerpt:
      "Kartu remi premium 54 kartu, desain aesthetic, UV glossy, kotak tin kolektibel.",
    price: 58000,
    tags: ["toys", "cards", "aesthetic"],
    thumbnail: "https://loremflickr.com/400/400/cards",
    images: [
      "https://loremflickr.com/400/400/cards",
      "https://loremflickr.com/400/400/game",
      "https://loremflickr.com/400/400/toys",
    ],
    createdAt: new Date("2024-06-06T08:00:00.000Z"),
    updatedAt: new Date("2024-06-06T08:00:00.000Z"),
  },
  {
    name: "Miniature Garden Terrarium Kit",
    slug: "miniature-garden-terrarium-kit",
    description:
      "Kit terrarium miniatur lengkap untuk membuat taman kaca sendiri. Isi: pot kaca 15cm, tanah khusus, moss, kerikil hias, miniatur 3pcs, dan panduan perawatan. Cocok untuk hadiah unik.",
    excerpt:
      "Kit terrarium miniatur lengkap, pot kaca 15cm, moss, kerikil, miniatur, panduan.",
    price: 145000,
    tags: ["toys", "terrarium", "diy"],
    thumbnail: "https://loremflickr.com/400/400/terrarium",
    images: [
      "https://loremflickr.com/400/400/terrarium",
      "https://loremflickr.com/400/400/plant",
      "https://loremflickr.com/400/400/craft",
    ],
    createdAt: new Date("2024-06-07T08:00:00.000Z"),
    updatedAt: new Date("2024-06-07T08:00:00.000Z"),
  },
  {
    name: "Squishy Toy Slow Rise Animal",
    slug: "squishy-toy-slow-rise-animal",
    description:
      "Mainan squishy slow rise berbentuk hewan lucu: roti kucing, corgi alpukat, dan capybara strawberry. Material PU foam lembut berkualitas, wangi fruity, ukuran 10cm. Cocok sebagai stress reliever.",
    excerpt:
      "Squishy slow rise hewan lucu 10cm, PU foam lembut wangi fruity, stress reliever.",
    price: 32000,
    tags: ["toys", "squishy", "cute"],
    thumbnail: "https://loremflickr.com/400/400/squishy",
    images: [
      "https://loremflickr.com/400/400/squishy",
      "https://loremflickr.com/400/400/cute",
      "https://loremflickr.com/400/400/toys",
    ],
    createdAt: new Date("2024-06-08T08:00:00.000Z"),
    updatedAt: new Date("2024-06-08T08:00:00.000Z"),
  },
  {
    name: "Glow In The Dark Star Sticker Set",
    slug: "glow-in-the-dark-star-sticker-set",
    description:
      "Set 200pcs stiker bintang dan bulan yang menyala dalam gelap. Material fosfor aman non-toxic, mudah ditempel dan dilepas tanpa bekas di dinding. Cocok untuk dekorasi kamar anak hingga remaja.",
    excerpt:
      "Set 200pcs stiker bintang glow in the dark, fosfor non-toxic, mudah dipasang.",
    price: 28000,
    tags: ["toys", "sticker", "glow"],
    thumbnail: "https://loremflickr.com/400/400/stars",
    images: [
      "https://loremflickr.com/400/400/stars",
      "https://loremflickr.com/400/400/glow",
      "https://loremflickr.com/400/400/decoration",
    ],
    createdAt: new Date("2024-06-09T08:00:00.000Z"),
    updatedAt: new Date("2024-06-09T08:00:00.000Z"),
  },
];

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
    console.log(`✅ Seeded ${result.insertedCount} products successfully`);

    const categories = {};
    products.forEach((p) => {
      const cat = p.tags[0];
      categories[cat] = (categories[cat] || 0) + 1;
    });
    console.log("\n📦 Products per category:");
    Object.entries(categories).forEach(([cat, count]) => {
      console.log(`   ${cat}: ${count} produk`);
    });

    console.log("\n💰 Price range:");
    const prices = products.map((p) => p.price);
    console.log(`   Min: Rp ${Math.min(...prices).toLocaleString("id-ID")}`);
    console.log(`   Max: Rp ${Math.max(...prices).toLocaleString("id-ID")}`);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
  } finally {
    await client.close();
    console.log("\n🔌 Connection closed");
  }
}

seed();
