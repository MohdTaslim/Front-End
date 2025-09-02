export default function Footer() {
  return (
    <footer className="bg-white text-gray-700 py-10 mt-10 shadow-inner">
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            S A Tensile Structure
          </h2>
          <p className="text-md">
            We provide high-quality tensile structures and modern solutions for
            architectural needs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Company</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-600">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                Sitemap
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Products & Services</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-blue-600">
                Tensile Design
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                Fabrication
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                Installation
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-blue-600">
                Maintenance
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact</h2>
          <ul className="space-y-2 text-sm">
            <li>📍 Mirganj, Bareilly, UP</li>
            <li>📞 +91 08044920010</li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 mt-10 pt-5 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} S A Tensile Structure. All Rights Reserved.
      </div>
    </footer>
  );
}
