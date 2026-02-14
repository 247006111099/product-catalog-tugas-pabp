# 🔧 Troubleshooting & FAQ

## Masalah Umum dan Solusinya

### 1. Error: "Cannot find module 'next'"

**Masalah:** Dependencies belum terinstall

**Solusi:**
```bash
npm install
```

### 2. Error: "Port 3000 is already in use"

**Masalah:** Port 3000 sudah digunakan aplikasi lain

**Solusi:**
```bash
# Cara 1: Kill process di port 3000
npx kill-port 3000

# Cara 2: Gunakan port lain
npm run dev -- -p 3001
```

### 3. Error: "Invalid src prop on next/image"

**Masalah:** Domain image tidak terdaftar di next.config.js

**Solusi:**
Pastikan `next.config.js` sudah include:
```javascript
images: {
  domains: ['fakestoreapi.com', 'cdn.dummyjson.com'],
}
```

### 4. Build Error: "Type error in TypeScript"

**Masalah:** TypeScript type mismatch

**Solusi:**
```bash
# Check TypeScript errors
npx tsc --noEmit

# Jika urgent, bisa skip type checking saat build
npm run build -- --no-type-check
```

### 5. API Fetch Error: "Failed to fetch"

**Masalah:** 
- Internet connection issue
- API endpoint down
- CORS issue

**Solusi:**
```bash
# Test API langsung
curl https://fakestoreapi.com/products

# Jika API down, tunggu atau ganti API
# Edit lib/api.ts dan ganti dengan API lain
```

### 6. Zustand State Tidak Persist

**Masalah:** Cart hilang saat refresh

**Catatan:** Ini behavior normal. Untuk persist state:

**Solusi (Optional):**
```typescript
// Install persist middleware
npm install zustand

// Update store/cartStore.ts
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist<CartStore>(
    (set, get) => ({
      // ... existing code
    }),
    {
      name: 'cart-storage',
    }
  )
);
```

### 7. Styling Tidak Muncul

**Masalah:** Tailwind CSS tidak ter-compile

**Solusi:**
```bash
# Restart dev server
npm run dev

# Clear .next cache
rm -rf .next
npm run dev
```

### 8. Images Loading Sangat Lambat

**Masalah:** FakeStore API server lambat

**Solusi:**
- Gunakan placeholder saat loading
- Enable image priority untuk hero images
- Consider caching di production

### 9. "Cannot read property 'map' of undefined"

**Masalah:** Data belum loaded tapi sudah di-render

**Solusi:**
```typescript
// Always check if data exists before mapping
{products && products.length > 0 && products.map(...)}

// Or use optional chaining
{products?.map(...)}
```

### 10. Vercel Deployment Failed

**Masalah:** Build error di Vercel

**Solusi:**
```bash
# Test build locally first
npm run build

# Check Vercel logs untuk error spesifik
# Pastikan environment variables sudah di-set (jika ada)
```

---

## 📋 Pre-Submission Checklist

Sebelum submit tugas, pastikan:

### Functionality
- [ ] Homepage (SSG) berfungsi dengan baik
- [ ] Categories page (SSG) menampilkan kategori
- [ ] Category detail (SSR) load produk by category
- [ ] Products page (CSR) dengan filter & search works
- [ ] Product detail (CSR) menampilkan info lengkap
- [ ] Add to cart berfungsi
- [ ] Cart page menampilkan items dengan benar
- [ ] Quantity update & remove item works
- [ ] Navbar cart counter update real-time

### Technical Requirements
- [ ] ✅ Next.js sebagai framework
- [ ] ✅ Minimal 3 teknik rendering (SSR, CSR, SSG)
- [ ] ✅ Data dari API publik (FakeStore API)
- [ ] ✅ State management (Zustand)
- [ ] ✅ TypeScript
- [ ] ✅ Tailwind CSS

### Optional Features
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Loading indicators
- [ ] Error handling
- [ ] Search & filter functionality
- [ ] Smooth animations
- [ ] Image optimization

### Documentation
- [ ] README.md comprehensive
- [ ] Code comments di bagian penting
- [ ] Git commit history yang jelas
- [ ] VIDEO_GUIDE.md untuk referensi

### Video (4-7 menit)
- [ ] Intro dengan nama & NIM
- [ ] Penjelasan setiap teknik rendering
- [ ] Demo fitur-fitur
- [ ] Penjelasan impact terhadap performa/UX
- [ ] Code snippets ditampilkan
- [ ] Audio jelas
- [ ] Screen recording smooth

### Submission
- [ ] GitHub repository uploaded
- [ ] Repository public/accessible
- [ ] README updated dengan info lengkap
- [ ] Video uploaded (YouTube/Drive)
- [ ] Link submitted via form

---

## 💡 Tips Optimasi

### Performance
1. **Enable Image Priority untuk Hero**
```typescript
<Image priority src={...} />
```

2. **Use Dynamic Imports untuk Heavy Components**
```typescript
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <Loading />
});
```

3. **Memoize Expensive Calculations**
```typescript
const filteredProducts = useMemo(() => 
  products.filter(...).sort(...),
  [products, searchTerm, sortBy]
);
```

### UX Improvements
1. Add skeleton loaders instead of spinner
2. Implement optimistic UI updates
3. Add toast notifications for actions
4. Implement infinite scroll for products
5. Add product comparison feature

### SEO
1. Add proper meta tags
2. Implement JSON-LD structured data
3. Create sitemap.xml
4. Add robots.txt

---

## 🎓 Learning Resources

### Next.js Official Docs
- https://nextjs.org/docs
- https://nextjs.org/learn

### Rendering Techniques
- SSR: https://nextjs.org/docs/pages/building-your-application/rendering/server-side-rendering
- CSR: https://nextjs.org/docs/pages/building-your-application/rendering/client-side-rendering
- SSG: https://nextjs.org/docs/pages/building-your-application/rendering/static-site-generation

### State Management
- Zustand: https://docs.pmnd.rs/zustand/getting-started/introduction
- Context API: https://react.dev/reference/react/useContext

### Tailwind CSS
- Docs: https://tailwindcss.com/docs
- Components: https://tailwindui.com/components

---

## 📞 Support

Jika ada masalah yang tidak tercantum di sini:

1. Check console browser untuk error messages
2. Check terminal untuk build/runtime errors
3. Google error message + "Next.js 14"
4. Stack Overflow
5. Next.js GitHub Issues
6. Tanya teman sekelas atau asisten dosen

---

**Happy Coding!** 🚀
