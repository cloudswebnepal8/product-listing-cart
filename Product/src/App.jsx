import { useState, useMemo } from "react";

const allProducts = [
  {
    id: 1,
    name: "Boss Headphone",
    rating: 5,
    reviews: 5,
    price: 100,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=220&fit=crop",
  },
  {
    id: 2,
    name: "Men's Wallet",
    rating: 4,
    reviews: 4,
    price: 50,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=300&h=220&fit=crop",
  },
  {
    id: 3,
    name: "Dell Laptop",
    rating: 4.5,
    reviews: 4.5,
    price: 1500,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=300&h=220&fit=crop",
  },
  {
    id: 4,
    name: "Soft Silk Saree",
    rating: 3.3,
    reviews: 3.3,
    price: 250,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=300&h=220&fit=crop",
  },
  {
    id: 5,
    name: "Men's Kurtha",
    rating: 3.5,
    reviews: 3.5,
    price: 150,
    category: "Clothing",
    image: "/kurtha.jpg",
  },
  {
    id: 6,
    name: "Gold Plated Bangles",
    rating: 3.3,
    reviews: 3.3,
    price: 60,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&h=220&fit=crop",
  },
];

const categories = ["All", "Electronics", "Clothing", "Accessories"];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const half = !filled && rating >= star - 0.5;
        return (
          <span key={star} className="relative inline-block w-4 h-4">
            
            <svg viewBox="0 0 20 20" className="w-4 h-4 text-gray-300 absolute inset-0" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z" />
            </svg>
            
            {(filled || half) && (
              <svg
                viewBox="0 0 20 20"
                className="w-4 h-4 text-yellow-400 absolute inset-0"
                fill="currentColor"
                style={half ? { clipPath: "inset(0 50% 0 0)" } : {}}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z" />
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
      <div className="bg-gray-100 h-52 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
          onError={(e) => {
            e.target.src = `https://placehold.co/300x220/e5e7eb/9ca3af?text=${encodeURIComponent(product.name)}`;
          }}
        />
      </div>
      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-base font-semibold text-gray-900">{product.name}</h3>
        <div className="flex items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>
        <p className="text-blue-700 font-bold text-lg">${product.price}</p>
        <button
          onClick={() => onAddToCart(product)}
          className="mt-1 w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium py-2.5 rounded-lg transition-colors duration-150"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("");
  const [cartCount, setCartCount] = useState(0);

  const filtered = useMemo(() => {
    let result = allProducts.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === "price_asc") result = [...result].sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc") result = [...result].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    else if (sortBy === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));

    return result;
  }, [search, category, sortBy]);

  const handleReset = () => {
    setSearch("");
    setCategory("All");
    setSortBy("");
  };

  const handleAddToCart = () => setCartCount((c) => c + 1);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      
      <header
        className="sticky top-0 z-20 px-6 py-3 flex items-center gap-4"
        style={{ background: "linear-gradient(90deg, #4f46e5 0%, #7c3aed 60%, #a855f7 100%)" }}
      >
        
        <div className="flex items-center gap-2 mr-4 shrink-0">
          <div className="bg-white/20 rounded-xl p-2">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">Product Listing</p>
            <p className="text-purple-200 text-xs leading-tight">Discover great products</p>
          </div>
        </div>

        <div className="flex-1 relative max-w-xl">
          <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-full bg-white text-sm text-gray-700 placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-300"
          />
        </div>

        <div className="relative shrink-0">
          <div className="flex items-center gap-1 bg-white/10 text-white text-sm px-3 py-2 rounded-full border border-white/20 cursor-pointer">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent outline-none text-white text-sm cursor-pointer pr-1"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="text-gray-800 bg-white">{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative shrink-0">
          <div className="flex items-center gap-1 bg-white/10 text-white text-sm px-3 py-2 rounded-full border border-white/20 cursor-pointer">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M6 12h12M10 17h4" />
            </svg>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent outline-none text-white text-sm cursor-pointer pr-1"
            >
              <option value="" className="text-gray-800 bg-white">Sort By</option>
              <option value="price_asc" className="text-gray-800 bg-white">Price: Low to High</option>
              <option value="price_desc" className="text-gray-800 bg-white">Price: High to Low</option>
              <option value="rating" className="text-gray-800 bg-white">Top Rated</option>
              <option value="name" className="text-gray-800 bg-white">Name A–Z</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="shrink-0 flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-sm px-4 py-2 rounded-full border border-white/20 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reset
        </button>

        {cartCount > 0 && (
          <div className="shrink-0 relative">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          </div>
        )}
      </header>

      <main className="flex-1 px-6 py-6">
        {filtered.length === 0 ? (
          <div className="text-center text-gray-400 mt-20 text-lg">No products found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
            ))}
          </div>
        )}
      </main>

      <footer
        className="px-6 py-4 flex items-center justify-between"
        style={{ background: "linear-gradient(90deg, #4f46e5 0%, #7c3aed 60%, #a855f7 100%)" }}
      >
        <div className="flex items-center gap-2 text-white text-sm font-semibold">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          Product Listing App
        </div>
        <p className="text-purple-200 text-xs">© 2026 Product Listing App. All rights reserved.</p>
      </footer>
    </div>
  );
}
