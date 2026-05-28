import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default async function ProductsPage({ searchParams }) {
  const category = searchParams?.category || 'all'

  // Fetch all categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name')

  // Fetch products - filter by category if selected
  let query = supabase
    .from('products')
    .select('*, categories(name, slug)')
    .eq('is_active', true)
    .order('created_at', { ascending: false })

  if (category !== 'all') {
    query = query.eq('categories.slug', category)
  }

  const { data: allProducts } = await query

  // Filter in JS if category selected (Supabase join filtering quirk)
  const products = category === 'all'
    ? allProducts
    : allProducts?.filter(p => p.categories?.slug === category)

  const categoryIcons = {
    Laptops: '💻',
    Desktops: '🖥️',
    Phones: '📱',
    Accessories: '🖱️',
  }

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

      {/* Page Header */}
      <section className="bg-gray-900 text-white px-6 py-12 text-center">
        <h1 className="text-3xl font-bold mb-2">Our Products</h1>
        <p className="text-gray-400">Browse our full catalog of genuine tech products</p>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          <Link
            href="/products"
            className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
              category === 'all'
                ? 'bg-red-500 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            All Products
          </Link>
          {categories?.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                category === cat.slug
                  ? 'bg-red-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {categoryIcons[cat.name] || '📦'} {cat.name}
            </Link>
          ))}
        </div>

        {/* Product Count */}
        <p className="text-gray-500 text-sm mb-6">
          {products?.length || 0} product{products?.length !== 1 ? 's' : ''} found
        </p>

        {/* Products Grid */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition group cursor-pointer"
              >
                {/* Image */}
                <div className="bg-gray-100 h-44 flex items-center justify-center text-5xl">
                  {categoryIcons[product.categories?.name] || '📦'}
                </div>

                <div className="p-4">
                  {/* Category */}
                  <div className="text-xs text-cyan-600 font-semibold mb-1 uppercase">
                    {product.categories?.name}
                  </div>

                  {/* Name */}
                  <h3 className="font-bold text-gray-800 text-sm mb-1 group-hover:text-red-500 transition leading-tight">
                    {product.name}
                  </h3>

                  {/* Brand */}
                  {product.brand && (
                    <div className="text-xs text-gray-400 mb-2">{product.brand}</div>
                  )}

                  {/* Price */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-bold text-gray-900">
                      KES {product.price.toLocaleString()}
                    </span>
                    {product.original_price && (
                      <span className="text-xs text-gray-400 line-through">
                        KES {product.original_price.toLocaleString()}
                      </span>
                    )}
                  </div>

                  {/* Stock */}
                  <div className={`text-xs font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-400">
            <div className="text-5xl mb-4">📦</div>
            <p className="text-lg font-medium">No products found in this category.</p>
          </div>
        )}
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