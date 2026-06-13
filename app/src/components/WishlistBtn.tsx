"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";

interface IProps {
  productId: string;
  initialWishlistId?: string;
  showLabel?: boolean;
}

export default function WishlistButton({
  productId,
  initialWishlistId,
  showLabel = false,
}: IProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [wishlistId, setWishlistId] = useState<string | null>(
    initialWishlistId ?? null,
  );

  useEffect(() => {
    setWishlistId(initialWishlistId ?? null);
  }, [initialWishlistId]);

  async function handleToggle() {
    setLoading(true);
    try {
      if (wishlistId) {
        await fetch(`/api/wishlist/${wishlistId}`, { method: "DELETE" });
        setWishlistId(null);
      } else {
        const response = await fetch("/api/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId }),
        });
        if (response.ok) {
          const data = await response.json();
          setWishlistId(data.wishlistId);
        }
      }
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const added = wishlistId !== null;

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleToggle}
        disabled={loading}
        className={`p-2 rounded-full shadow transition-colors disabled:opacity-50 ${
          added
            ? "bg-red-600 text-white"
            : "bg-white text-gray-400 hover:text-red-600"
        }`}
      >
        <Heart size={16} fill={added ? "currentColor" : "none"} />
      </button>
      {showLabel && (
        <span className="text-sm text-gray-400">
          {added ? "In your wishlist" : "Add to wishlist"}
        </span>
      )}
    </div>
  );
}
