import { cookies } from "next/headers";
import ProductList from "@/components/ProductList";

export default async function ProductsPage() {
  const cookieStore = await cookies();
  const loggedIn = cookieStore.get("Authorization")?.value ? true : false;

  return (
    <main className="max-w-7xl mx-auto px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">All Products</h1>
      <ProductList loggedIn={loggedIn} />
    </main>
  );
}
