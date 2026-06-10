import Link from "next/link";
import { IProduct } from "@/server/models/Product";

export default async function FeaturedProducts() {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/products?limit=8`,
    { cache: "no-store" },
  );
  const products: IProduct[] = await response.json();

  return (
    <div className="py-16 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="text-sm font-medium text-red-600 hover:underline"
          >
            See All →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product._id?.toString()}
              href={`/products/${product.slug}`}
              className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <img
                src={product.thumbnail}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-800 truncate">
                  {product.name}
                </h3>
                <p className="text-red-600 font-bold mt-1">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
