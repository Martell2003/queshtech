'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import Navbar from '@/components/Navbar'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart()

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          <span className="text-red-500">Quesh</span>
          <span className="text-cyan-400">tech</span>
          <span className="text-white text-lg font-normal ml-2">.Computers.</span>
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-cyan-400 transition">Home</Link>
          <Link href="/products" className="hover:text-cyan-400 transition">Products</Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          Your Cart {totalItems > 0 && <span className="text-red-500">({totalItems} items)</span>}
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
            <p className="text-gray-400 mb-6">Add some products to get started</p>
            <Link href="/products" className="bg-red-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-red-400 transition">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Cart Items */}
            <div className="md:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4 items-center">
                  <div className="bg-gray-100 rounded-lg w-16 h-16 flex items-center justify-center text-2xl flex-shrink-0">
                    {item.categories?.name === 'Laptops' ? '💻' :
                     item.categories?.name === 'Phones' ? '📱' :
                     item.categories?.name === 'Desktops' ? '🖥️' : '🖱️'}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 text-sm">{item.name}</h3>
                    <p className="text-gray-400 text-xs">{item.brand}</p>
                    <p className="text-red-500 font-bold mt-1">KES {item.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition font-bold"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition font-bold"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-300 hover:text-red-500 transition text-lg ml-2"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-xl border border-gray-100 p-6 h-fit">
              <h2 className="font-bold text-gray-800 mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal ({totalItems} items)</span>
                  <span>KES {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span className="text-green-600">Calculated at checkout</span>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between font-bold text-gray-900">
                  <span>Total</span>
                  <span>KES {totalPrice.toLocaleString()}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="w-full bg-red-500 text-white font-bold py-3 rounded-xl hover:bg-red-400 transition text-sm text-center block"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/products"
                className="w-full text-center text-gray-400 text-sm mt-3 block hover:text-gray-600 transition"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}