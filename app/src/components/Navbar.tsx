import Link from "next/link";
import { cookies } from "next/headers";
import { Heart } from "lucide-react";
import LogoutBtn from "./LogoutBtn";

export default async function Navbar() {
  const cookieStore = await cookies();
  const signedIn = cookieStore.get("Authorization")?.value ? true : false;

  return (
    <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold text-red-600 tracking-tight"
        >
          OKAERI
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors"
          >
            Products
          </Link>
          <Link
            href="/wishlist"
            className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-red-600 transition-colors"
          >
            <Heart size={14} />
            Wishlist
          </Link>
          {signedIn ? (
            <LogoutBtn />
          ) : (
            <Link
              href="/login"
              className="text-sm font-medium bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
