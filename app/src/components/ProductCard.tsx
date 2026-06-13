import Link from "next/link";
import { IProduct } from "@/server/models/Product";
import WishlistBtn from "@/components/WishlistBtn";

interface IProps {
  product: IProduct;
  loggedIn: boolean;
  wishlistId?: string;
}

export default function ProductCard({ product, loggedIn, wishlistId }: IProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
      <div className="relative">
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {loggedIn && (
          <div className="absolute top-2 right-2">
            <WishlistBtn
              productId={product._id?.toString() || ""}
              initialWishlistId={wishlistId}
            />
          </div>
        )}
      </div>
      <Link href={`/products/${product.slug}`}>
        <div className="p-4">
          <h3 className="text-sm font-semibold text-gray-800 truncate">
            {product.name}
          </h3>
          <p className="text-xs text-gray-400 mt-1 truncate">
            {product.excerpt}
          </p>
          <p className="text-red-600 font-bold mt-2">
            Rp {product.price.toLocaleString("id-ID")}
          </p>
        </div>
      </Link>
    </div>
  );
}
