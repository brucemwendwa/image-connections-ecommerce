export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">IC</span>
            </div>
            <span className="font-bold text-lg">Image Connections</span>
          </div>
          <p className="text-gray-400">
            Premium phone and accessories store with the best products and prices.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li>
              <a href="/" className="hover:text-primary transition">
                Home
              </a>
            </li>
            <li>
              <a href="/products" className="hover:text-primary transition">
                Products
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition">
                Contact
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold mb-4">Contact</h3>
          <p className="text-gray-400 mb-2">📧 support@imageconnections.com</p>
          <p className="text-gray-400 mb-2">📱 +1 (555) 123-4567</p>
          <p className="text-gray-400">📍 123 Tech Street, San Francisco, CA</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-800 mt-8 pt-8 flex justify-between items-center">
        <p className="text-gray-400 text-sm">
          © 2026 Image Connections. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="text-gray-400 hover:text-primary transition">
            Twitter
          </a>
          <a href="#" className="text-gray-400 hover:text-primary transition">
            Facebook
          </a>
          <a href="#" className="text-gray-400 hover:text-primary transition">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
