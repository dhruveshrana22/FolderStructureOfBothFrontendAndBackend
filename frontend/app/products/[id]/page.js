'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import productService from '@/lib/api-services/product.service';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await productService.getProductById(params.id);
        
        if (response.success) {
          setProduct(response.data.product);
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch product');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchProduct();
    }
  }, [params.id]);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const response = await productService.deleteProduct(params.id);
      if (response.success) {
        router.push('/products');
      }
    } catch (err) {
      alert(err.message || 'Failed to delete product');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <p className="text-gray-600">Loading product...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error || 'Product not found'}
          </div>
          <Link
            href="/products"
            className="text-blue-600 hover:underline"
          >
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          href="/products"
          className="text-blue-600 hover:underline mb-4 inline-block"
        >
          ← Back to Products
        </Link>

        {/* Product Details */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Images */}
          {product.images && product.images.length > 0 && (
            <div className="w-full h-96 bg-gray-200">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6">
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm ${
                    product.isActive
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {product.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-blue-600">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Description
              </h2>
              <p className="text-gray-700">{product.description}</p>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-500">Category</p>
                <p className="text-lg font-semibold text-gray-900">
                  {product.category}
                </p>
              </div>
              {product.brand && (
                <div>
                  <p className="text-sm text-gray-500">Brand</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {product.brand}
                  </p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500">Stock</p>
                <p className="text-lg font-semibold text-gray-900">
                  {product.stock}
                </p>
              </div>
              {product.sku && (
                <div>
                  <p className="text-sm text-gray-500">SKU</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {product.sku}
                  </p>
                </div>
              )}
              <div>
                <p className="text-sm text-gray-500">Rating</p>
                <p className="text-lg font-semibold text-gray-900">
                  {product.rating.toFixed(1)} ({product.numReviews} reviews)
                </p>
              </div>
            </div>

            {/* Created By */}
            {product.createdBy && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Created By</p>
                <p className="text-lg font-semibold text-gray-900">
                  {product.createdBy.name} ({product.createdBy.email})
                </p>
              </div>
            )}

            {/* Timestamps */}
            <div className="mb-6 text-sm text-gray-500">
              <p>Created: {new Date(product.createdAt).toLocaleString()}</p>
              <p>Updated: {new Date(product.updatedAt).toLocaleString()}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Link
                href={`/products/${product._id}/edit`}
                className="flex-1 text-center bg-yellow-600 text-white px-6 py-3 rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Edit Product
              </Link>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

