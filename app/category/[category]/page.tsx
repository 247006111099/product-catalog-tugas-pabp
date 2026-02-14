import { getProductsByCategory } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

// SSR - Server-Side Rendering
// Menggunakan dynamic rendering dengan no-store cache
export const dynamic = 'force-dynamic';

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = params;
  const products = await getProductsByCategory(category);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm">
        <Link href="/" className="text-primary hover:underline">Home</Link>
        {' / '}
        <Link href="/categories" className="text-primary hover:underline">Categories</Link>
        {' / '}
        <span className="capitalize">{category}</span>
      </div>

      <h1 className="text-4xl font-bold mb-2 capitalize">{category}</h1>
      <p className="text-gray-600 mb-8">
        {products.length} products found
      </p>

      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* SSR Info */}
      <div className="mt-12 bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">⚡ Server-Side Rendering (SSR)</h3>
        <p className="text-gray-700">
          Halaman kategori produk ini menggunakan <strong>Server-Side Rendering</strong>. 
          Data di-fetch pada setiap request untuk memastikan data selalu up-to-date. 
          Halaman di-render di server sebelum dikirim ke client.
        </p>
      </div>
    </div>
  );
}
