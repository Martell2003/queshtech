'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'

export default function Navbar() {
  const { totalItems } = useCart()

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-2xl font-bold tracking-tight">
        <span className="text-red-500">Quesh</span>
        <span className="text-cyan-400">tech</span>
        <span className="text-white text-lg font-normal ml-2">.Computers.</span>
      </Link>
      <div className="flex items-center gap-6 text-sm font-medium">
        <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
        <Link href="/products" className="hover:text-cyan-400 transition">Products</Link>
        <Link href="/about" className="hover:text-cyan-400 transition">About</Link>
        <Link href="/contact" className="hover:text-cyan-400 transition">Contact</Link>
        <Link href="/cart" className="relative hover:text-cyan-400 transition">
          <span className="text-xl">🛒</span>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  )
}