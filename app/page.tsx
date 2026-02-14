import Link from 'next/link';
import { getCategories, getAllProducts } from '@/lib/api';
import { Zap, TrendingUp, Shield, Package } from 'lucide-react';

// SSG - Static Site Generation
// Halaman ini di-generate saat build time dan di-cache
export default async function Home() {
  // Data di-fetch saat build time
  const categories = await getCategories();
  const products = await getAllProducts();
  
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl p-12 mb-12">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to ShopHub
          </h1>
          <p className="text-xl mb-8 opacity-90">
            Discover amazing products with the best prices. Built with Next.js using SSG for optimal performance.
          </p>
          <div className="flex gap-4">
            <Link 
              href="/categories" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse Categories
            </Link>
            <Link 
              href="/products" 
              className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Zap className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Fast Delivery</h3>
          <p className="text-sm text-gray-600">Get your order in 2-3 days</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Secure Payment</h3>
          <p className="text-sm text-gray-600">100% secure transactions</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <TrendingUp className="w-12 h-12 text-blue-500 mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Best Prices</h3>
          <p className="text-sm text-gray-600">Competitive market rates</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md text-center">
          <Package className="w-12 h-12 text-purple-500 mx-auto mb-4" />
          <h3 className="font-semibold mb-2">Quality Products</h3>
          <p className="text-sm text-gray-600">Verified and authentic</p>
        </div>
      </div>

      {/* Categories Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/category/${category}`}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow text-center group"
            >
              <div className="text-4xl mb-3">
                {getCategoryIcon(category)}
              </div>
              <h3 className="font-semibold capitalize group-hover:text-primary transition-colors">
                {category}
              </h3>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Featured Products</h2>
          <Link href="/products" className="text-primary hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md p-4">
              <div className="relative h-48 mb-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="font-semibold mb-2 line-clamp-2">{product.title}</h3>
              <p className="text-2xl font-bold text-primary mb-3">
                ${product.price.toFixed(2)}
              </p>
              <Link
                href={`/product/${product.id}`}
                className="block w-full bg-primary text-white text-center py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* SSG Info Banner */}
      <div className="mt-12 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">🚀 Static Site Generation (SSG)</h3>
        <p className="text-gray-700">
          Halaman ini menggunakan <strong>Static Site Generation</strong>. 
          Data di-fetch pada saat build time dan halaman di-generate sebagai file HTML statis, 
          memberikan performa loading yang sangat cepat dan SEO yang optimal.
        </p>
      </div>
    </div>
  );
}

function getCategoryIcon(category: string): string {
  const icons: { [key: string]: string } = {
    electronics: '💻',
    jewelery: '💎',
    "men's clothing": '👔',
    "women's clothing": '👗',
  };
  return icons[category] || '🛍️';
}
