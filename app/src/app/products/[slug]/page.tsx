import { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { ChevronRight, Tag } from "lucide-react";
import WishlistBtn from "@/components/WishlistBtn";
import { IProduct } from "@/server/models/Product";
import Wishlist from "@/server/models/Wishlist";
import { verifyToken } from "@/server/helpers/jwt";
import { ObjectId } from "mongodb";

interface IProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: IProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${slug}`,
    );
    const product: IProduct = await response.json();

    return {
      title: `${product.name} — Okaeri Store`,
      description: product.excerpt,
      openGraph: { images: [product.thumbnail] },
    };
  } catch {
    return {
      title: "Okaeri",
      description: "Your everyday Japanese-style variety store",
    };
  }
}

export default async function ProductDetailPage({ params }: IProps) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const authToken = cookieStore.get("Authorization")?.value;
  const loggedIn = !!authToken;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${slug}`,
  );
  const product: IProduct = await response.json();

  let existingWishlistId: string | undefined;
  if (loggedIn && product._id) {
    try {
      const decoded = verifyToken(authToken!) as { _id: string };
      const existing = await Wishlist.findByUserAndProduct(
        new ObjectId(decoded._id),
        new ObjectId(product._id),
      );
      if (existing) existingWishlistId = existing._id!.toString();
    } catch {}
  }

  return (
    <main className="max-w-5xl mx-auto px-8 py-10">
      <nav className="flex items-center gap-1 text-sm text-gray-400 mb-8">
        <Link href="/" className="hover:text-red-600 transition-colors">
          Home
        </Link>
        <ChevronRight size={14} />
        <Link href="/products" className="hover:text-red-600 transition-colors">
          Products
        </Link>
        <ChevronRight size={14} />
        <span className="text-gray-700 truncate max-w-xs">{product.name}</span>
      </nav>

      <div className="flex gap-10">
        <div className="shrink-0">
          <img
            src={product.thumbnail}
            alt={product.name}
            className="w-72 h-72 object-cover rounded-2xl shadow-md"
          />
        </div>

        <div className="flex-1">
          <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            {product.category}
          </span>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {product.name}
          </h1>
          <p className="text-3xl font-bold text-red-600 mb-4">
            Rp {product.price.toLocaleString("id-ID")}
          </p>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {product.description}
          </p>

          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full"
                >
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
            </div>
          )}

          {loggedIn ? (
            <WishlistBtn
              productId={product._id!.toString()}
              initialWishlistId={existingWishlistId}
              showLabel={true}
            />
          ) : (
            <Link
              href="/login"
              className="inline-block bg-red-600 text-white text-sm font-medium px-6 py-2 rounded-full hover:bg-red-700 transition-colors"
            >
              Login to add this product to Wishlist
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
