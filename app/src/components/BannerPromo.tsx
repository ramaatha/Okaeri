export default function BannerPromo() {
  return (
    <div className="bg-red-600 text-white py-16 px-8 text-center">
      <p className="text-sm font-medium tracking-widest uppercase mb-2">
        Special Offer
      </p>
      <h1 className="text-4xl font-bold mb-4">Up to 50% Off Selected Items</h1>
      <p className="text-lg mb-6 opacity-90">
        Discover our latest collection of everyday essentials
      </p>
      <a
        href="/products"
        className="inline-block bg-white text-red-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors"
      >
        Shop Now
      </a>
    </div>
  );
}
