export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* Navigation */}
      <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tight">
          <span className="text-red-500">Quesh</span>
          <span className="text-cyan-400">tech</span>
          <span className="text-white text-lg font-normal ml-2">.Computers.</span>
        </div>
        <div className="flex gap-6 text-sm font-medium">
          <a href="#" className="hover:text-cyan-400 transition">Home</a>
          <a href="#" className="hover:text-cyan-400 transition">Products</a>
          <a href="#" className="hover:text-cyan-400 transition">About</a>
          <a href="#" className="hover:text-cyan-400 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gray-900 text-white px-6 py-24 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">
            <span className="text-red-500">Quesh</span>
            <span className="text-cyan-400">tech</span>
            {" "}Computers
          </h1>
          <p className="text-xl text-gray-300 mb-4">
            Your Trusted Computer Store in Kenya
          </p>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            Laptops, desktops, phones, and accessories — quality products at the best prices, delivered to your door.
          </p>
          <a
            href="#products"
            className="bg-red-500 text-white font-bold px-10 py-4 rounded-full hover:bg-red-400 transition text-lg"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* Categories */}
      <section id="products" className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          Shop by Category
        </h2>
        <p className="text-gray-500 text-center mb-10">Find exactly what you need</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Laptops", icon: "💻", count: "50+ models" },
            { name: "Desktops", icon: "🖥️", count: "20+ models" },
            { name: "Phones", icon: "📱", count: "30+ models" },
            { name: "Accessories", icon: "🖱️", count: "100+ items" },
          ].map((cat) => (
            <div
              key={cat.name}
              className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition cursor-pointer border border-gray-100 group"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <div className="font-bold text-gray-800 group-hover:text-red-500 transition">{cat.name}</div>
              <div className="text-xs text-gray-400 mt-1">{cat.count}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-900 text-white px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-2 text-center">
            Why Choose Queshtech?
          </h2>
          <p className="text-gray-400 text-center mb-10">We go beyond just selling computers</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Genuine Products", desc: "100% authentic products with full manufacturer warranty.", icon: "✅" },
              { title: "M-Pesa Payments", desc: "Pay easily and securely via M-Pesa STK push or card.", icon: "💳" },
              { title: "Fast Delivery", desc: "Nationwide delivery across Kenya. Same-day in Nairobi.", icon: "🚀" },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 rounded-xl border border-gray-700 hover:border-cyan-400 transition">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-red-500 text-white px-6 py-12 text-center">
        <h2 className="text-2xl font-bold mb-3">Ready to upgrade your tech?</h2>
        <p className="text-red-100 mb-6">Visit us in Nairobi or order online — we deliver nationwide.</p>
        <a href="#" className="bg-white text-red-500 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition">
          View All Products
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 text-center py-8 text-sm">
        <div className="mb-2 font-bold text-white">
          <span className="text-red-500">Quesh</span>
          <span className="text-cyan-400">tech</span> .Computers.
        </div>
        <div>© 2026 Queshtech Computers. All rights reserved. | Nairobi, Kenya</div>
      </footer>

    </main>
  );
}