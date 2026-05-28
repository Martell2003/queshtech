import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default async function ProductPage({ params }) {
  const { slug } = await params

  const { data: product } = await supabase
    .from('products')
    .select('*, categories(name, slug)')
    .eq('slug', slug)
    .single()

  if (!product) {
    return (
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Product not found</h1>
          <Link href="/products" className="text-red-500 hover:underline">
            Back to products
          </Link>
        </div>
      </main>
    )
  }

  const categoryIcons = {
    Laptops: '💻', Desktops: '🖥️', Phones: '📱', Accessories: '🖱️',
  }

  const discount = product.original_price
    ? Math.round((1 - product.price / product.original_price) * 100)
    : null

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Navigation */}
      <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          <span className="text-red-500">Quesh</span>
          <span className="text-cyan-400">tech</span>
          <span className="text-white text-lg font-normal ml-2">.Computers.</span>
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <Link href="/products" className="text-cyan-400">Products</Link>
          <Link href="/about" className="hover:text-cyan-400 transition">About</Link>
          <Link href="/contact" className="hover:text-cyan-400 transition">Contact</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
          <Link href="/" className="hover:text-red-500 transition">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-red-500 transition">Products</Link>
          <span>/</span>
          <Link href={`/products?category=${product.categories?.slug}`} className="hover:text-red-500 transition">
            {product.categories?.name}
          </Link>
          <span>/</span>
          <span className="text-gray-600">{product.name}</span>
        </div>

        {/* Product Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Left — Image */}
          <div className="bg-white rounded-2xl border border-gray-100 flex items-center justify-center h-80 text-8xl shadow-sm">
            {categoryIcons[product.categories?.name] || '📦'}
          </div>

          {/* Right — Details */}
          <div>
            {/* Category + Discount badge */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs text-cyan-600 font-semibold uppercase bg-cyan-50 px-3 py-1 rounded-full">
                {product.categories?.name}
              </span>
              {discount && (
                <span className="text-xs text-white font-bold bg-red-500 px-3 py-1 rounded-full">
                  {discount}% OFF
                </span>
              )}
            </div>

            {/* Name */}
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{product.name}</h1>

            {/* Brand */}
            {product.brand && (
              <p className="text-gray-400 text-sm mb-4">by {product.brand}</p>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-bold text-gray-900">
                KES {product.price.toLocaleString()}
              </span>
              {product.original_price && (
                <span className="text-lg text-gray-400 line-through">
                  KES {product.original_price.toLocaleString()}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Stock */}
            <div className={`text-sm font-semibold mb-6 ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
              {product.stock > 0 ? `✓ In stock — ${product.stock} units available` : '✗ Out of stock'}
            </div>

            {/* Action Buttons */}
            {product.stock > 0 ? (
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 bg-red-500 text-white font-bold py-3 px-6 rounded-xl hover:bg-red-400 transition text-sm">
                  Add to Cart
                </button>
                <button className="flex-1 bg-gray-900 text-white font-bold py-3 px-6 rounded-xl hover:bg-gray-700 transition text-sm">
                  Buy Now
                </button>
              </div>
            ) : (
              <button disabled className="w-full bg-gray-200 text-gray-400 font-bold py-3 px-6 rounded-xl text-sm cursor-not-allowed">
                Out of Stock
              </button>
            )}

            {/* Assurance */}
            <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs text-gray-500">
              <div className="bg-white border border-gray-100 rounded-xl p-3">
                <div className="text-lg mb-1">✅</div>
                Genuine product
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-3">
                <div className="text-lg mb-1">🚚</div>
                Fast delivery
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-3">
                <div className="text-lg mb-1">💳</div>
                M-Pesa accepted
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center py-8 text-sm mt-16">
        <div className="mb-2 font-bold text-white">
          <span className="text-red-500">Quesh</span>
          <span className="text-cyan-400">tech</span> .Computers.
        </div>
        <div>© 2026 Queshtech Computers. All rights reserved. | Nairobi, Kenya</div>
      </footer>

    </main>
  )
}