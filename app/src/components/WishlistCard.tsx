"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Trash2 } from "lucide-react";

interface IProductInfo {
  name: string;
  slug: string;
  price: number;
  thumbnail: string;
}

interface IProps {
  id: string;
  product: IProductInfo;
}

export default function WishlistCard({ id, product }: IProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    setDeleting(true);
    try {
      await fetch(`/api/wishlist/${id}`, { method: "DELETE" });
      router.refresh();
    } catch (err) {
      console.error(err);
      setDeleting(false);
    }
  }

  return (
    <div className="group border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition relative bg-white">
      <button
        onClick={handleDelete}
        disabled={deleting}
        className="absolute top-2 left-2 z-10 bg-white/90 text-gray-400 hover:text-red-600 p-1.5 rounded-full shadow transition-colors disabled:opacity-50"
        title="Remove from wishlist"
      >
        <Trash2 size={14} />
      </button>
      <Link href={`/products/${product.slug}`}>
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
        />
        <div className="p-3">
          <p className="text-sm font-medium text-gray-800 truncate">
            {product.name}
          </p>
          <p className="text-red-500 text-sm font-semibold mt-1">
            Rp {product.price.toLocaleString("id-ID")}
          </p>
        </div>
      </Link>
    </div>
  );
}
