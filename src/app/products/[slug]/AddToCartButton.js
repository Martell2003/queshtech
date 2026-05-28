'use client'

import { useCart } from '@/context/CartContext'
import { useRouter } from 'next/navigation'

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart()
  const router = useRouter()

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <button
        onClick={() => addToCart(product)}
        className="flex-1 bg-red-500 text-white font-bold py-3 px-6 rounded-xl hover:bg-red-400 transition text-sm"
      >
        Add to Cart
      </button>
      <button
        onClick={() => { addToCart(product); router.push('/cart') }}
        className="flex-1 bg-gray-900 text-white font-bold py-3 px-6 rounded-xl hover:bg-gray-700 transition text-sm"
      >
        Buy Now
      </button>
    </div>
  )
}