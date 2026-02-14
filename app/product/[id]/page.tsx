'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';
import { useCartStore } from '@/store/cartStore';
import { Star, ShoppingCart, ArrowLeft } from 'lucide-react';
import Loading from '@/components/Loading';

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    async function loadProduct() {
      try {
        setLoading(true);
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error('Failed to load product:', err);
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      setIsAdding(true);
      for (let i = 0; i < quantity; i++) {
        addItem(product);
      }
      setTimeout(() => setIsAdding(false), 500);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-red-600">Product not found</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Link 
        href="/products" 
        className="inline-flex items-center gap-2 text-primary hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="relative h-96">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <span className="inline-block bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-medium capitalize">
              {product.category}
            </span>
          </div>

          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(product.rating.rate)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-600">
              {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mb-8">
            <span className="text-4xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Description</h2>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                -
              </button>
              <span className="w-12 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`w-full flex items-center justify-center gap-3 py-4 px-8 rounded-lg text-lg font-semibold transition-all ${
              isAdding
                ? 'bg-green-500 text-white'
                : 'bg-primary text-white hover:bg-blue-600'
            }`}
          >
            <ShoppingCart className="w-6 h-6" />
            {isAdding ? 'Added to Cart!' : 'Add to Cart'}
          </button>

          {/* Features */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">🚚</div>
              <p className="text-sm font-medium">Free Shipping</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">↩️</div>
              <p className="text-sm font-medium">Easy Returns</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl mb-2">✓</div>
              <p className="text-sm font-medium">Authentic</p>
            </div>
          </div>
        </div>
      </div>

      {/* CSR Info */}
      <div className="mt-12 bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg">
        <h3 className="font-semibold text-lg mb-2">🎨 Client-Side Rendering (CSR)</h3>
        <p className="text-gray-700">
          Halaman detail produk ini menggunakan <strong>Client-Side Rendering</strong>. 
          Data produk di-fetch dari browser dengan useEffect, memungkinkan interaksi 
          real-time seperti penambahan ke cart dan update quantity.
        </p>
      </div>
    </div>
  );
}
