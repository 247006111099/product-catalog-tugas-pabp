# 📚 Panduan Git & GitHub

## Langkah-langkah Upload ke GitHub (+5 poin)

### 1. Inisialisasi Git Repository

```bash
# Masuk ke folder project
cd product-catalog

# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: ShopHub E-Commerce App with SSR, CSR, SSG"
```

### 2. Buat Repository di GitHub

1. Buka https://github.com
2. Login dengan akun GitHub Anda
3. Klik tombol **"New"** atau **"+"** → **"New repository"**
4. Isi form:
   - **Repository name:** `product-catalog-shophub`
   - **Description:** "E-Commerce app with Next.js implementing SSR, CSR, SSG - Tugas 1 PABP"
   - **Public** atau **Private** (terserah)
   - **JANGAN** centang "Add README" (kita sudah punya)
5. Klik **"Create repository"**

### 3. Connect Local ke GitHub

```bash
# Add remote origin (ganti dengan URL repository Anda)
git remote add origin https://github.com/[USERNAME]/product-catalog-shophub.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

### 4. Struktur Commit yang Baik

Setelah initial commit, buat beberapa commit yang menunjukkan proses development:

```bash
# Commit untuk setup project
git add .
git commit -m "feat: setup Next.js project with TypeScript and Tailwind"

# Commit untuk API integration
git add lib/api.ts
git commit -m "feat: implement API integration with FakeStore API"

# Commit untuk SSG implementation
git add app/page.tsx app/categories/
git commit -m "feat: implement SSG for homepage and categories"

# Commit untuk SSR implementation
git add app/category/
git commit -m "feat: implement SSR for category pages"

# Commit untuk CSR implementation
git add app/products/ app/product/
git commit -m "feat: implement CSR for products listing and detail"

# Commit untuk state management
git add store/
git commit -m "feat: implement Zustand for cart state management"

# Commit untuk components
git add components/
git commit -m "feat: add reusable components (Navbar, ProductCard, Loading)"

# Commit untuk cart functionality
git add app/cart/
git commit -m "feat: implement shopping cart with full CRUD operations"

# Final commit
git add .
git commit -m "docs: update README with comprehensive documentation"

# Push all commits
git push origin main
```

### 5. Verifikasi Repository

Buka repository Anda di GitHub dan pastikan:
- ✅ Semua file ter-upload
- ✅ README.md terbaca dengan baik
- ✅ Commit history terlihat jelas
- ✅ .gitignore berfungsi (node_modules tidak ter-upload)

### 6. Best Practices

**DO:**
- ✅ Gunakan commit message yang descriptive
- ✅ Commit secara bertahap (tidak semua sekaligus)
- ✅ Tulis README yang comprehensive
- ✅ Gunakan .gitignore untuk exclude file yang tidak perlu

**DON'T:**
- ❌ Commit node_modules
- ❌ Commit .env atau API keys
- ❌ Commit message yang tidak jelas ("update", "fix")
- ❌ Upload dalam satu commit besar

## 📝 Template README Badges (Optional)

Tambahkan ke bagian atas README.md untuk tampilan profesional:

```markdown
# ShopHub - E-Commerce Product Catalog

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)
![License](https://img.shields.io/badge/License-Academic-green)

> Aplikasi e-commerce modern dengan implementasi SSR, CSR, dan SSG
```

## 🔗 Submission

Setelah upload ke GitHub:

1. Copy URL repository: `https://github.com/[USERNAME]/product-catalog-shophub`
2. Submit link ini di form: https://forms.gle/NLLaJT24sBTQbXh37
3. Pastikan repository **public** agar bisa diakses dosen

## 🎯 Poin yang Didapat

Dengan mengikuti guide ini, Anda akan mendapat:
- **+5 poin** untuk submit repository GitHub
- Commit history yang baik menunjukkan profesionalisme
- README yang comprehensive memudahkan review
- Portfolio piece yang bisa ditunjukkan ke rekruter

---

**Good luck!** 🚀
