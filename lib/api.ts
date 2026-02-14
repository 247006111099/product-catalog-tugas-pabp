import { Product } from '@/types/product';

const API_BASE_URL = 'https://fakestoreapi.com';

export async function getAllProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE_URL}/products`, {
    cache: 'force-cache', // For SSG
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  
  return res.json();
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const res = await fetch(`${API_BASE_URL}/products/category/${category}`, {
    cache: 'no-store', // For SSR
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch products by category');
  }
  
  return res.json();
}

export async function getProductById(id: number): Promise<Product> {
  const res = await fetch(`${API_BASE_URL}/products/${id}`, {
    cache: 'no-store',
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch product');
  }
  
  return res.json();
}

export async function getCategories(): Promise<string[]> {
  const res = await fetch(`${API_BASE_URL}/products/categories`, {
    cache: 'force-cache', // For SSG
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch categories');
  }
  
  return res.json();
}

// Client-side fetch (for CSR)
export async function fetchProductsClient(): Promise<Product[]> {
  const res = await fetch(`${API_BASE_URL}/products`);
  
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  
  return res.json();
}
