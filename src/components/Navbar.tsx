'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#6B4F2A] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative w-14 h-14 bg-white rounded-lg p-1">
              <Image
                src="/logo.png"
                alt="Juuka Exports Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <span className="text-lg font-bold block">Juuka Exports</span>
              <span className="text-xs text-white/70 block">Eat Fresh, Live Healthy</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            <Link 
              href="/" 
              className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              href="/products" 
              className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors font-medium"
            >
              Products
            </Link>
            <Link 
              href="/about" 
              className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors font-medium"
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors font-medium"
            >
              Contact
            </Link>
            <Link
              href="/admin"
              className="ml-4 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors font-medium flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Admin</span>
            </Link>
            <Link
              href="/contact"
              className="ml-4 bg-[#A67C52] hover:bg-[#8B6642] text-white px-6 py-2.5 rounded-lg font-medium transition-colors"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#5A3F24]">
          <div className="px-4 py-4 space-y-2">
            <Link
              href="/"
              className="block px-4 py-3 rounded-lg hover:bg-white/10 transition"
              onClick={() => setIsOpen(false)}
            >
              🏠 Home
            </Link>
            <Link
              href="/products"
              className="block px-4 py-3 rounded-lg hover:bg-white/10 transition"
              onClick={() => setIsOpen(false)}
            >
              📦 Products
            </Link>
            <Link
              href="/about"
              className="block px-4 py-3 rounded-lg hover:bg-white/10 transition"
              onClick={() => setIsOpen(false)}
            >
              ℹ️ About
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-3 rounded-lg hover:bg-white/10 transition"
              onClick={() => setIsOpen(false)}
            >
              📞 Contact
            </Link>
            <Link
              href="/admin"
              className="block px-4 py-3 rounded-lg hover:bg-white/10 transition"
              onClick={() => setIsOpen(false)}
            >
              ⚙️ Admin
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-3 bg-[#A67C52] hover:bg-[#8B6642] rounded-lg text-center mt-4 font-semibold"
              onClick={() => setIsOpen(false)}
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
