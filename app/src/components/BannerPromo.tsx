export default function BannerPromo() {
  return (
    <div className="relative bg-red-600 text-white py-20 px-8 overflow-hidden">
      <div className="absolute -top-16 -right-16 w-64 h-64 bg-red-500 rounded-full opacity-40" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-red-700 rounded-full opacity-30" />

      <div className="relative max-w-7xl mx-auto text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold tracking-widest uppercase px-4 py-1 rounded-full mb-4">
          Special Offer
        </span>
        <h1 className="text-5xl font-bold mb-4 leading-tight">
          Up to <span className="text-yellow-300">50% Off</span>
          <br />
          Selected Items
        </h1>
        <p className="text-lg mb-8 opacity-90 max-w-lg mx-auto">
          Discover our latest collection of minimalist everyday essentials
        </p>
        <a
          href="/products"
          className="inline-block bg-white text-red-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors shadow-lg"
        >
          Shop Now →
        </a>
      </div>
    </div>
  );
}
