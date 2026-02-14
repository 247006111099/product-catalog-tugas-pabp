# ShopHub - E-Commerce Product Catalog

Aplikasi web e-commerce modern yang dibangun dengan Next.js 14, mendemonstrasikan berbagai teknik rendering (SSR, CSR, SSG) dan state management.

## 🎯 Tugas 1 - Pengembangan Aplikasi Berbasis Platform

**Mahasiswa:** [Nama Anda]  
**NIM:** [NIM Anda]  
**Mata Kuliah:** Pengembangan Aplikasi Berbasis Platform

## 📋 Deskripsi Proyek

ShopHub adalah aplikasi katalog produk e-commerce yang mengimplementasikan tiga teknik rendering utama dalam Next.js:

1. **Server-Side Rendering (SSR)** - Halaman kategori produk
2. **Client-Side Rendering (CSR)** - Halaman daftar produk & detail produk
3. **Static Site Generation (SSG)** - Homepage & halaman kategori

## ✨ Fitur Utama

### Fitur Wajib (80 poin)
- ✅ **Next.js Framework** - Menggunakan Next.js 14 dengan App Router
- ✅ **SSR** - Kategori produk di-render server-side untuk data real-time
- ✅ **CSR** - Product listing dengan filter & search interaktif
- ✅ **SSG** - Homepage dan kategori di-generate static untuk performa optimal
- ✅ **API Integration** - Menggunakan FakeStore API (https://fakestoreapi.com)
- ✅ **State Management** - Zustand untuk global cart state

### Fitur Tambahan (+20 poin)
- ✅ **Responsive Design** - Mobile-first dengan Tailwind CSS
- ✅ **Loading Indicators** - Loading state di setiap fetch
- ✅ **Error Handling** - Error boundary dan fallback UI
- ✅ **UI/UX Enhancement** - Animasi smooth, hover effects, toast notifications
- ✅ **Performance Optimization**:
  - Image optimization dengan Next.js Image
  - Lazy loading components
  - Code splitting otomatis
- ✅ **Search & Filter** - Real-time product filtering
- ✅ **Shopping Cart** - Full cart functionality dengan quantity management

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **API:** FakeStore API
- **Icons:** Lucide React
- **Deployment:** Vercel (optional)

## 📁 Struktur Proyek

```
product-catalog/
├── app/
│   ├── page.tsx                    # Homepage (SSG) ✅
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global styles
│   ├── categories/
│   │   └── page.tsx                # Categories list (SSG) ✅
│   ├── category/
│   │   └── [category]/
│   │       └── page.tsx            # Category products (SSR) ✅
│   ├── products/
│   │   └── page.tsx                # All products (CSR) ✅
│   ├── product/
│   │   └── [id]/
│   │       └── page.tsx            # Product detail (CSR) ✅
│   └── cart/
│       └── page.tsx                # Shopping cart
├── components/
│   ├── Navbar.tsx                  # Navigation bar
│   ├── ProductCard.tsx             # Product card component
│   ├── Loading.tsx                 # Loading component
│   └── ErrorComponent.tsx          # Error handling
├── store/
│   └── cartStore.ts                # Zustand cart store
├── lib/
│   └── api.ts                      # API utilities
├── types/
│   └── product.ts                  # TypeScript types
└── README.md
```

## 🚀 Implementasi Teknik Rendering

### 1. Static Site Generation (SSG)

**File:** `app/page.tsx`, `app/categories/page.tsx`

```typescript
// Data di-fetch saat build time
export default async function Home() {
  const categories = await getCategories();
  const products = await getAllProducts();
  // ...
}
```

**Karakteristik:**
- Data di-fetch pada **build time**
- Halaman di-generate sebagai HTML statis
- Performa sangat cepat (served from CDN)
- SEO optimal

**Use Case:** Homepage, daftar kategori (data jarang berubah)

### 2. Server-Side Rendering (SSR)

**File:** `app/category/[category]/page.tsx`

```typescript
// Force dynamic rendering
export const dynamic = 'force-dynamic';

export default async function CategoryPage({ params }: CategoryPageProps) {
  const products = await getProductsByCategory(params.category);
  // ...
}
```

**Karakteristik:**
- Data di-fetch pada **setiap request**
- Render di server sebelum dikirim ke client
- Data selalu up-to-date
- SEO-friendly

**Use Case:** Halaman kategori produk (data dapat berubah)

### 3. Client-Side Rendering (CSR)

**File:** `app/products/page.tsx`, `app/product/[id]/page.tsx`

```typescript
'use client';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  
  useEffect(() => {
    async function loadProducts() {
      const data = await fetchProductsClient();
      setProducts(data);
    }
    loadProducts();
  }, []);
  // ...
}
```

**Karakteristik:**
- Data di-fetch di **browser**
- Interaksi real-time tanpa reload
- Filter dan search instant
- Loading state

**Use Case:** Produk listing dengan filter, detail produk interaktif

## 🗄️ State Management dengan Zustand

**File:** `store/cartStore.ts`

```typescript
export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: (product) => { /* ... */ },
  removeItem: (productId) => { /* ... */ },
  updateQuantity: (productId, quantity) => { /* ... */ },
  getTotalPrice: () => { /* ... */ },
}));
```

**Keunggulan:**
- Lightweight (< 1KB)
- Tidak perlu provider/context
- TypeScript support
- Persistent state

## 📊 Performa & Optimasi

1. **Image Optimization**
   - Next.js Image component dengan lazy loading
   - Automatic WebP conversion
   - Responsive images

2. **Code Splitting**
   - Automatic route-based splitting
   - Dynamic imports untuk components besar

3. **Caching Strategy**
   - SSG: force-cache untuk static data
   - SSR: no-store untuk fresh data
   - CSR: client-side caching

4. **UI/UX**
   - Loading skeletons
   - Smooth transitions
   - Error boundaries
   - Toast notifications

## 🚀 Cara Menjalankan Project

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

```bash
# Clone repository
git clone [URL_REPOSITORY]
cd product-catalog

# Install dependencies
npm install

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build untuk Production

```bash
npm run build
npm start
```

## 📦 API yang Digunakan

**FakeStore API:** https://fakestoreapi.com

Endpoints:
- `GET /products` - Semua produk
- `GET /products/categories` - Daftar kategori
- `GET /products/category/{category}` - Produk per kategori
- `GET /products/{id}` - Detail produk

## 🎥 Video Demonstrasi

Video demonstrasi menjelaskan:
1. Overview aplikasi dan fitur-fitur utama
2. Implementasi SSR di halaman kategori
3. Implementasi CSR di halaman produk
4. Implementasi SSG di homepage
5. State management dengan Zustand
6. Fitur tambahan (filter, cart, responsive)
7. Dampak terhadap performa dan UX

**Link Video:** [URL_VIDEO_DEMONSTRASI]

## 📝 Catatan Pengembangan

### Perbedaan Rendering Techniques:

| Teknik | Kapan Data Di-fetch | SEO | Performa | Use Case |
|--------|-------------------|-----|----------|----------|
| SSG | Build time | ⭐⭐⭐ | ⭐⭐⭐ | Static content |
| SSR | Request time | ⭐⭐⭐ | ⭐⭐ | Dynamic data |
| CSR | Browser runtime | ⭐ | ⭐⭐ | Interactive UI |

### Challenges & Solutions:

1. **Challenge:** Image loading dari external API
   - **Solution:** Next.js Image dengan domains config

2. **Challenge:** State persistence across pages
   - **Solution:** Zustand global store

3. **Challenge:** Performance optimization
   - **Solution:** Lazy loading, memoization, code splitting

## 🎓 Pembelajaran

Melalui proyek ini, saya memahami:
- Perbedaan fundamental antara SSR, CSR, dan SSG
- Kapan menggunakan setiap teknik rendering
- Trade-offs antara performa, SEO, dan real-time data
- Implementasi state management modern
- Best practices Next.js development

## 📄 Lisensi

Project ini dibuat untuk keperluan tugas akademik.

## 👤 Author

**[Nama Anda]**  
NIM: [NIM Anda]  
Email: [Email Anda]

---

**Deadline:** Sabtu, 21 Februari 2026 @ 23:59  
**Submit Link:** https://forms.gle/NLLaJT24sBTQbXh37
