import Link from 'next/link';
import { getCategories } from '@/lib/api';

// SSG - Static Site Generation
export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Product Categories</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category}
            href={`/category/${category}`}
            className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1"
          >
            <div className="text-center">
              <div className="text-6xl mb-4">{getCategoryIcon(category)}</div>
              <h2 className="text-xl font-semibold capitalize mb-2">{category}</h2>
              <p className="text-primary font-medium">Browse Products →</p>
            </div>
          </Link>
        ))}
      </div>

      {/* SSG Info */}
      <div className="mt-12 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">🚀 Static Site Generation (SSG)</h3>
        <p className="text-gray-700">
          Halaman kategori ini menggunakan <strong>SSG</strong>. 
          Daftar kategori di-fetch saat build time dan di-cache untuk performa maksimal.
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
