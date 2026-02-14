# 🎥 Panduan Video Demonstrasi (4-7 Menit)

## Script Video untuk Tugas 1

### 📌 Intro (30 detik)
**[Screen: Homepage]**

"Halo, saya [Nama] dengan NIM [NIM]. Ini adalah video demonstrasi Tugas 1 Pengembangan Aplikasi Berbasis Platform. Saya telah membuat aplikasi e-commerce bernama ShopHub menggunakan Next.js dengan implementasi tiga teknik rendering: SSR, CSR, dan SSG."

---

## 🎬 Segmen 1: Overview Aplikasi (1 menit)

**[Navigasi melalui aplikasi]**

"ShopHub adalah katalog produk e-commerce yang mengintegrasikan FakeStore API. Mari saya tunjukkan fitur-fitur utamanya:"

1. **Homepage** - "Ini adalah homepage dengan hero section, kategori produk, dan featured products"
2. **Categories** - "Kita bisa browse produk berdasarkan kategori"
3. **Products** - "Halaman ini menampilkan semua produk dengan fitur search dan filter"
4. **Product Detail** - "Setiap produk memiliki halaman detail lengkap"
5. **Shopping Cart** - "Dan tentu saja, ada shopping cart yang functional"

---

## 🎬 Segmen 2: Static Site Generation (1 menit)

**[Screen: Homepage]**

"Mari kita bahas implementasi teknik rendering. Pertama, SSG atau Static Site Generation."

**[Scroll ke info banner SSG]**

"Homepage dan halaman categories menggunakan SSG. Perhatikan banner biru ini - data di-fetch pada saat build time dan halaman di-generate sebagai HTML statis."

**[Buka DevTools → Network → Refresh]**

"Jika saya refresh, notice bahwa tidak ada API call ke FakeStore API karena data sudah di-embed dalam HTML. Ini memberikan performa loading yang sangat cepat."

**[Show code - app/page.tsx]**

```typescript
// Data di-fetch saat build time
export default async function Home() {
  const categories = await getCategories();
  const products = await getAllProducts();
  // Data sudah tersedia di HTML
}
```

"Keuntungan SSG: performa maksimal, SEO optimal, dan cocok untuk konten yang jarang berubah."

---

## 🎬 Segmen 3: Server-Side Rendering (1 menit)

**[Screen: Category page]**

"Kedua, SSR atau Server-Side Rendering. Halaman kategori produk menggunakan SSR."

**[Click kategori Electronics]**

"Setiap kali saya mengakses halaman kategori, data di-fetch fresh dari server."

**[Show green info banner]**

"Notice banner hijau ini menjelaskan bahwa halaman ini menggunakan SSR. Data di-render di server sebelum dikirim ke browser."

**[Show code - app/category/[category]/page.tsx]**

```typescript
// Force dynamic rendering
export const dynamic = 'force-dynamic';

export default async function CategoryPage({ params }: CategoryPageProps) {
  // Data di-fetch setiap request
  const products = await getProductsByCategory(params.category);
}
```

"Keuntungan SSR: data selalu up-to-date, SEO-friendly, cocok untuk konten dinamis."

---

## 🎬 Segmen 4: Client-Side Rendering (1.5 menit)

**[Screen: Products page]**

"Ketiga, CSR atau Client-Side Rendering. Halaman products menggunakan CSR."

**[Buka DevTools → Network]**

"Perhatikan, saat halaman dimuat pertama kali, ada loading indicator..."

**[Show loading state]**

"...kemudian data di-fetch dari browser menggunakan useEffect."

**[Demonstrate search feature]**

"Keunggulan CSR terlihat di fitur interaktif ini. Saya bisa search produk secara real-time..."

**[Type "shirt" in search box]**

"...tanpa reload halaman. Filter langsung bekerja."

**[Demonstrate sort]**

"Sorting juga instant. Price low to high, high to low, atau berdasarkan rating."

**[Show code - app/products/page.tsx]**

```typescript
'use client';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  
  useEffect(() => {
    // Data di-fetch di browser
    async function loadProducts() {
      const data = await fetchProductsClient();
      setProducts(data);
    }
    loadProducts();
  }, []);
}
```

"Keuntungan CSR: interaksi real-time, filtering instant, user experience yang smooth."

---

## 🎬 Segmen 5: State Management dengan Zustand (1 menit)

**[Screen: Product detail page]**

"Aplikasi ini juga menggunakan Zustand untuk state management global."

**[Click "Add to Cart"]**

"Perhatikan counter di navbar berubah instant saat saya add to cart."

**[Add multiple items from different pages]**

"State cart accessible dari mana saja. Saya bisa add dari halaman detail..."

**[Navigate to products page, add more]**

"...atau dari halaman products."

**[Open cart page]**

"Semua item tersimpan di global state. Saya bisa update quantity, remove item, atau clear cart."

**[Show code - store/cartStore.ts]**

```typescript
export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: (product) => { /* global state */ },
  removeItem: (productId) => { /* ... */ },
  getTotalPrice: () => { /* ... */ },
}));
```

---

## 🎬 Segmen 6: Fitur Tambahan & UX (1 menit)

**[Demonstrate responsive design]**

"Dari sisi UX, aplikasi ini fully responsive."

**[Resize browser window]**

"Layout menyesuaikan dari desktop ke mobile."

**[Show other features]**

"Fitur tambahan lainnya:"
1. Loading indicators di setiap fetch
2. Error handling yang baik
3. Smooth animations dan transitions
4. Image optimization dengan Next.js Image
5. Toast notification saat add to cart

**[Quick demo of each]**

---

## 🎬 Segmen 7: Performa & Impact (30 detik)

**[Open DevTools → Lighthouse]**

"Dari sisi performa:"

- "SSG memberikan first load yang sangat cepat"
- "SSR memastikan data selalu fresh"
- "CSR memberikan interaksi yang smooth"
- "Zustand membuat state management efisien tanpa prop drilling"

**[Show performance metrics if available]**

---

## 🎬 Outro (30 detik)

**[Screen: Homepage]**

"Jadi kesimpulannya, ShopHub mengimplementasikan:"

✅ Static Site Generation untuk homepage dan categories  
✅ Server-Side Rendering untuk halaman kategori produk  
✅ Client-Side Rendering untuk product listing dan detail  
✅ State management dengan Zustand untuk shopping cart  
✅ Plus fitur tambahan untuk meningkatkan UX

"Semua source code tersedia di GitHub repository saya. Terima kasih!"

**[Show final screen dengan:]**
- GitHub repo link
- Nama & NIM
- "Tugas 1 - Pengembangan Aplikasi Berbasis Platform"

---

## 📝 Tips Recording:

1. **Persiapan:**
   - Clear browser cache sebelum recording
   - Close tabs yang tidak perlu
   - Zoom browser ke 90-100% untuk visibility
   - Test audio sebelum mulai

2. **During Recording:**
   - Speak clearly dan tidak terlalu cepat
   - Point cursor ke elemen yang sedang dijelaskan
   - Pause sebentar sebelum pindah topik
   - Jangan rush - 7 menit cukup panjang

3. **Screen Recording Tools:**
   - OBS Studio (free, powerful)
   - Loom (easy, browser-based)
   - Camtasia (paid, professional)
   - QuickTime (Mac)

4. **Editing:**
   - Cut bagian yang salah
   - Add text overlay untuk highlights
   - Background music (optional, subtle)
   - Export di 1080p minimum

---

## ✅ Checklist Video:

- [ ] Intro dengan nama & NIM
- [ ] Overview aplikasi
- [ ] Penjelasan SSG dengan demo & code
- [ ] Penjelasan SSR dengan demo & code
- [ ] Penjelasan CSR dengan demo & code
- [ ] Demo state management
- [ ] Demo fitur tambahan
- [ ] Penjelasan impact terhadap performa/UX
- [ ] Outro dengan kesimpulan
- [ ] Total durasi 4-7 menit

---

**Good luck!** 🚀
