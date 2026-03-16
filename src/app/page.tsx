import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { products } from '@/data/products';

export default function Home() {
  const featuredProducts = products.slice(0, 6);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-[#6B4F2A] text-white">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&h=1080&fit=crop"
            alt="Uganda Agricultural Fields"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#6B4F2A]/80"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Exporting Uganda's Finest Agricultural Products
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-[#E8DCC8]">
              Connecting global buyers with premium farm produce from the heart of Africa. 
              Quality you can trust, delivered with care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="bg-[#A67C52] hover:bg-[#8B6642] text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors text-center"
              >
                View Products
              </Link>
              <Link
                href="/contact"
                className="bg-white text-[#6B4F2A] hover:bg-[#E8DCC8] px-8 py-4 rounded-lg text-lg font-semibold transition-colors text-center"
              >
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-[#5A4A3A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#A67C52]">10+</div>
              <div className="text-lg mt-2">Products</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#A67C52]">15+</div>
              <div className="text-lg mt-2">Countries Served</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#A67C52]">500+</div>
              <div className="text-lg mt-2">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#A67C52]">8+</div>
              <div className="text-lg mt-2">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#6B4F2A] mb-6">
                Fresh from Uganda to the World
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Juuka Exports International (U) LTD is a leading agricultural export 
                company based in Uganda. We specialize in sourcing and exporting premium 
                agricultural products to international markets.
              </p>
              <p className="text-gray-600 text-lg mb-6">
                Our commitment to quality, reliability, and sustainable farming practices 
                has made us a trusted partner for buyers worldwide. We work directly with 
                local farmers to ensure the best products reach your doorstep.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-[#3A7D44] text-2xl">✓</span>
                  <span className="text-gray-700">Quality Assured</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#3A7D44] text-2xl">✓</span>
                  <span className="text-gray-700">Direct from Farmers</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#3A7D44] text-2xl">✓</span>
                  <span className="text-gray-700">Global Shipping</span>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=600&fit=crop"
                alt="Farmers in Uganda"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#6B4F2A] mb-4">
              Our Export Products
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our premium selection of agricultural products sourced from 
              the fertile lands of Uganda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-[#A67C52] text-white px-3 py-1 rounded-full text-sm">
                    {product.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#6B4F2A] mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 line-clamp-2 mb-4">
                    {product.description}
                  </p>
                  <span className="text-[#A67C52] font-semibold group-hover:underline">
                    View Details →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-block bg-[#6B4F2A] hover:bg-[#5A3F24] text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#6B4F2A] mb-4">
              Why Choose Juuka Exports
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We are committed to delivering excellence in every shipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#A67C52] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#6B4F2A] mb-4">Quality Assurance</h3>
              <p className="text-gray-600">
                Every product undergoes rigorous quality checks to meet international 
                export standards and your specifications.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#A67C52] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#6B4F2A] mb-4">Direct from Farmers</h3>
              <p className="text-gray-600">
                We work directly with local farmers, ensuring fair prices and 
                sustainable farming practices.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#A67C52] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#6B4F2A] mb-4">Competitive Pricing</h3>
              <p className="text-gray-600">
                Best market prices with transparent costing and flexible payment 
                options for our international clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#6B4F2A] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Order Your Products?
          </h2>
          <p className="text-xl text-[#E8DCC8] mb-8">
            Contact us today for a customized quote. We're ready to serve you!
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-[#6B4F2A] hover:bg-[#E8DCC8] px-10 py-4 rounded-lg text-xl font-semibold transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
