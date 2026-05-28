'use client'

import { supabase } from '@/lib/supabase'
import { useCart } from '@/context/CartContext'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { useState } from 'react'

export default function CheckoutPage() {
  const { cart, totalItems, totalPrice, clearCart } = useCart()
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', county: '', town: '', address: ''
  })
  const [paymentMethod, setPaymentMethod] = useState('mpesa')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit() {
  if (!form.fullName || !form.phone || !form.county || !form.town) {
    alert('Please fill in all required fields')
    return
  }
  setLoading(true)

  try {
    // 1. Save the order
    const { data: order, error: orderError } = await supabase
  .from('orders')
  .insert({
    full_name: form.fullName,
    email: form.email,
    phone: form.phone,
    county: form.county,
    town: form.town,
    address: form.address,
    payment_method: paymentMethod,
    total: totalPrice,
    status: 'pending'
  })
  .select()
  .single()

if (orderError) {
  console.error('Order error details:', JSON.stringify(orderError))
  throw orderError
}

    // 2. Save all order items
    const orderItems = cart.map(item => ({
      order_id: order.id,
      product_id: item.id,
      product_name: item.name,
      quantity: item.quantity,
      unit_price: item.price
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) throw itemsError

    // 3. Success
    setLoading(false)
    setSubmitted(true)
    clearCart()

  } catch (error) {
    console.error('Order failed:', error)
    alert('Something went wrong placing your order. Please try again.')
    setLoading(false)
  }
}

  if (cart.length === 0 && !submitted) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Your cart is empty</h2>
          <Link href="/products" className="bg-red-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-red-400 transition">
            Browse Products
          </Link>
        </div>
      </main>
    )
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="text-center py-20 max-w-md mx-auto px-6">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed!</h2>
          <p className="text-gray-500 mb-2">Thank you, {form.fullName}!</p>
          <p className="text-gray-500 mb-8">
            We will contact you on <span className="font-bold text-gray-700">{form.phone}</span> to confirm your order and arrange payment.
          </p>
          <Link href="/products" className="bg-red-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-red-400 transition">
            Continue Shopping
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Form */}
          <div className="md:col-span-2 space-y-6">

            {/* Delivery Details */}
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="font-bold text-gray-800 mb-4">Delivery Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 font-medium">Full Name *</label>
                  <input
                    name="fullName" value={form.fullName} onChange={handleChange}
                    placeholder="John Kamau"
                    className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium">Phone Number *</label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    placeholder="0712 345 678"
                    className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium">Email</label>
                  <input
                    name="email" value={form.email} onChange={handleChange}
                    placeholder="john@email.com"
                    className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium">County *</label>
                  <input
                    name="county" value={form.county} onChange={handleChange}
                    placeholder="Nairobi"
                    className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium">Town *</label>
                  <input
                    name="town" value={form.town} onChange={handleChange}
                    placeholder="Westlands"
                    className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium">Street / Building</label>
                  <input
                    name="address" value={form.address} onChange={handleChange}
                    placeholder="Sarit Centre, 2nd Floor"
                    className="w-full mt-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-red-400"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h2 className="font-bold text-gray-800 mb-4">Payment Method</h2>
              <div className="space-y-3">
                {[
                  { id: 'mpesa', label: 'M-Pesa', desc: 'Pay via M-Pesa STK push', icon: '📱' },
                  { id: 'card', label: 'Card', desc: 'Visa or Mastercard', icon: '💳' },
                  { id: 'cod', label: 'Pay on Delivery', desc: 'Cash on delivery', icon: '💵' },
                ].map(method => (
                  <label
                    key={method.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition ${
                      paymentMethod === method.id
                        ? 'border-red-400 bg-red-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio" name="payment" value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                      className="accent-red-500"
                    />
                    <span className="text-2xl">{method.icon}</span>
                    <div>
                      <div className="font-semibold text-gray-800 text-sm">{method.label}</div>
                      <div className="text-gray-400 text-xs">{method.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl border border-gray-100 p-6 h-fit">
            <h2 className="font-bold text-gray-800 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.name} × {item.quantity}</span>
                  <span className="font-medium">KES {(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4 space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>KES {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="text-green-600">TBD</span>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span>KES {totalPrice.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-red-500 text-white font-bold py-3 rounded-xl hover:bg-red-400 transition text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Placing order...' : `Place Order — KES ${totalPrice.toLocaleString()}`}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}