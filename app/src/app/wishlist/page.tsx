import { cookies } from "next/headers";
import { verifyToken } from "@/server/helpers/jwt";
import Wishlist from "@/server/models/Wishlist";
import { IProduct } from "@/server/models/Product";
import { ObjectId } from "mongodb";
import Link from "next/link";
import WishlistCard from "@/components/WishlistCard";

interface IWishlistItem {
  _id: ObjectId;
  userId: ObjectId;
  productId: ObjectId;
  product: IProduct;
}

export default async function WishlistPage() {
  const cookieStore = await cookies();
  const authToken = cookieStore.get("Authorization")?.value;

  if (!authToken) {
    return (
      <main className="max-w-7xl mx-auto px-8 py-24 text-center">
        <p className="text-2xl font-semibold text-gray-700 mb-2">
          Your Wishlist
        </p>
        <p className="text-gray-400 mb-6">
          Please login first to see your wishlist
        </p>
        <Link
          href="/login"
          className="inline-block bg-red-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-red-700 transition"
        >
          Login
        </Link>
      </main>
    );
  }

  const decoded = verifyToken(authToken) as { _id: string; email: string };
  const wishlists = (await Wishlist.getWishlistByUser(
    new ObjectId(decoded._id),
  )) as IWishlistItem[];

  return (
    <main className="max-w-7xl mx-auto px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
        {wishlists.length > 0 && (
          <span className="text-sm text-gray-400">
            {wishlists.length} item{wishlists.length > 1 ? "s" : ""}
          </span>
        )}
      </div>

      {wishlists.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-gray-400 text-lg mb-4">Your wishlist is empty</p>
          <Link
            href="/products"
            className="inline-block bg-red-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-red-700 transition"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {wishlists.map((item) => (
            <WishlistCard
              key={item._id.toString()}
              id={item._id.toString()}
              product={{
                name: item.product.name,
                slug: item.product.slug,
                price: item.product.price,
                thumbnail: item.product.thumbnail,
              }}
            />
          ))}
        </div>
      )}
    </main>
  );
}
