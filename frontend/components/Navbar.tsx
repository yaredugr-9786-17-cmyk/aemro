'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-dark-light border-b border-opacity-10 border-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-dark">
            📖
          </div>
          <span>AEMRO</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/find-tutor" className="hover:text-primary transition">
            Find a Tutor
          </Link>
          <Link href="/become-tutor" className="hover:text-primary transition">
            Become a Tutor
          </Link>
          <Link href="/about" className="hover:text-primary transition">
            About Us
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/admin" className="hover:text-primary transition">
            Admin
          </Link>
          <Link href="/signin" className="btn-primary">
            Sign In
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-light border-t border-opacity-10 border-white">
          <div className="px-6 py-4 flex flex-col gap-4">
            <Link href="/find-tutor">Find a Tutor</Link>
            <Link href="/become-tutor">Become a Tutor</Link>
            <Link href="/about">About Us</Link>
            <Link href="/admin">Admin</Link>
            <Link href="/signin" className="btn-primary text-center">
              Sign In
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
