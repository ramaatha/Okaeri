"use client";

import { useState, useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import { IProduct } from "@/server/models/Product";

interface IProps {
  loggedIn: boolean;
}

const LIMIT = 12;

export default function ProductList({ loggedIn }: IProps) {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [page, setPage] = useState(1);
  const [morePage, setMorePage] = useState(true);
  const [search, setSearch] = useState("");
  const [wishlistMap, setWishlistMap] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!loggedIn) return;
    fetch("/api/wishlist")
      .then((res) => res.json())
      .then((items: { _id: string; productId: string }[]) => {
        const map: Record<string, string> = {};
        items.forEach((item) => {
          map[item.productId.toString()] = item._id.toString();
        });
        setWishlistMap(map);
      })
      .catch(() => {});
  }, [loggedIn]);

  async function fetchProducts(
    pageNumber: number,
    searchQuery: string,
    reset = false,
  ) {
    const response = await fetch(
      `/api/products?page=${pageNumber}&limit=${LIMIT}&search=${searchQuery}`,
    );
    const data: IProduct[] = await response.json();

    if (data.length < LIMIT) setMorePage(false);
    else setMorePage(true);

    if (reset) setProducts(data);
    else setProducts((prev) => [...prev, ...data]);
  }

  useEffect(() => {
    setPage(1);
    setMorePage(true);
    fetchProducts(1, search, true);
  }, [search]);

  function loadMore() {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchProducts(nextPage, search);
  }

  return (
    <div>
      <div className="flex justify-center mb-8">
        <SearchBar onSearch={(val) => setSearch(val)} />
      </div>

      <InfiniteScroll
        dataLength={products.length}
        next={loadMore}
        hasMore={morePage}
        loader={<p className="text-center text-gray-400 py-4">Loading...</p>}
        endMessage={
          <p className="text-center text-gray-400 py-4">No more products</p>
        }
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product._id?.toString()}
              product={product}
              loggedIn={loggedIn}
              wishlistId={wishlistMap[product._id?.toString() || ""]}
            />
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
}
