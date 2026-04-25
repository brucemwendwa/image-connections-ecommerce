import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-primary to-blue-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Welcome to Image Connections
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Premium phones and accessories for every lifestyle
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:shadow-lg transition"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Why Choose Us?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-accent rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L9 5.414V17a1 1 0 102 0V5.414l6.293 6.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Fast Shipping</h3>
            <p className="text-gray-600">Free overnight shipping on orders over $50</p>
          </div>

          {/* Feature 2 */}
          <div className="bg-accent rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M8.433 7.418c.155.03.299.076.4.156.12.087.164.226.082.414-.054.146-.226.282-.532.465-.405.244-.835.418-1.239.473-.204.026-.558.056-1.157.056H6.371a.896.896 0 00-.787.477A13.97 13.97 0 005.6 15.3a.896.896 0 001.595.957 12.281 12.281 0 001.566-2.782h2.25c.618 0 .875.158 1.038.331.16.172.32.447.32.744 0 .865-.835 1.512-2.404 1.512-.664 0-1.459-.213-2.057-.558a1 1 0 10-.109 1.978c.656.127 1.638.392 2.205.585.567.193 1.044.267 1.324.267 2.59 0 4.45-1.077 4.45-3.64 0-1.15-.525-2.058-1.202-2.514.586-.44.991-1.134.991-1.742 0-.468-.147-.924-.42-1.312a2.09 2.09 0 00-.564-.531 1.991 1.991 0 00-.564-.53c.076-.277.124-.56.124-.848 0-.179-.016-.356-.045-.53a13.465 13.465 0 00-.487-2.953 1.9 1.9 0 00-1.838-1.239H9.936c-.196 0-.362.04-.487.11a.908.908 0 00-.513.456l-2.852 5.153c-.426.798-.949 1.379-1.652 1.819Z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">Quality Products</h3>
            <p className="text-gray-600">100% genuine and verified products from top brands</p>
          </div>

          {/* Feature 3 */}
          <div className="bg-accent rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fillRule="evenodd"
                  d="M5 2a1 1 0 011 1v1h1V3a1 1 0 11-2 0v3H3V5a1 1 0 010-2h2zm0 4a1 1 0 011 1v1h1V7a1 1 0 11-2 0v3H3V9a1 1 0 010-2h2zm0 4a1 1 0 011 1v1h1v-1a1 1 0 11-2 0v3H3v-1a1 1 0 010-2h2z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2 text-gray-900">24/7 Support</h3>
            <p className="text-gray-600">Dedicated customer support available round the clock</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Explore Our Collections</h2>
          <p className="text-xl mb-8 opacity-90">
            Browse our extensive catalog of smartphones and accessories
          </p>
          <Link
            to="/products"
            className="inline-block bg-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
          >
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
}
