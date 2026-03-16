import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#4A3728] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Juuka Exports International (U) LTD</h3>
            <p className="text-[#A67C52] mb-4">Eat Fresh, Live Healthy</p>
            <p className="text-gray-300">
              Your trusted partner in exporting premium Ugandan agricultural products 
              to markets worldwide. We source the finest produce from Ugandan farmers 
              and deliver excellence to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-[#A67C52] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-[#A67C52] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-[#A67C52] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-[#A67C52] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-300">
              <li>📍 Juuka, Uganda</li>
              <li>📞 +256 700 000 000</li>
              <li>✉️ info@juukaexports.com</li>
              <li>🌐 www.juukaexports.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#5A4A3A] mt-8 pt-8 text-center text-gray-400">
          <p>© {new Date().getFullYear()} Juuka Exports International (U) LTD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
