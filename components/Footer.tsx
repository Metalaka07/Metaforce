export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">ShopHub</h3>
            <p className="text-gray-400">
              Toko online terpercaya dengan produk berkualitas dan harga terbaik.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="/products" className="text-gray-400 hover:text-white transition">Products</a></li>
              <li><a href="/cart" className="text-gray-400 hover:text-white transition">Cart</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><a href="/products?category=Electronics" className="text-gray-400 hover:text-white transition">Electronics</a></li>
              <li><a href="/products?category=Accessories" className="text-gray-400 hover:text-white transition">Accessories</a></li>
              <li><a href="/products?category=Storage" className="text-gray-400 hover:text-white transition">Storage</a></li>
              <li><a href="/products?category=Home" className="text-gray-400 hover:text-white transition">Home</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@shophub.com</li>
              <li>Phone: +62 812-3456-7890</li>
              <li>Address: Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 ShopHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
