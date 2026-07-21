'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-dark to-dark-light flex flex-col items-center justify-center px-6 py-20">
      {/* Trust Badge */}
      <div className="mb-12 flex items-center gap-2 bg-dark-light border border-primary border-opacity-30 rounded-full px-6 py-3">
        <span className="text-primary text-xl">⭐</span>
        <span className="text-sm text-gray-300">Trusted by 2,400+ students across Ethiopia</span>
      </div>

      {/* Main Heading */}
      <h1 className="text-5xl md:text-7xl font-bold text-center mb-6 max-w-4xl">
        Find Trusted Tutors Across Ethiopia
      </h1>

      {/* Tagline */}
      <p className="text-xl md:text-2xl text-center mb-4 max-w-3xl">
        Developing Minds. <span className="text-primary font-bold">Building Futures.</span>
      </p>

      {/* Description */}
      <p className="text-gray-400 text-center max-w-2xl mb-12 text-lg">
        Tell us what you want to learn, and we'll connect you with a qualified tutor that fits your needs.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
        <Link href="/find-tutor" className="btn-primary text-center flex items-center justify-center gap-2">
          Find a Tutor
          <span>→</span>
        </Link>
        <Link href="/become-tutor" className="btn-secondary text-center">
          Become a Tutor
        </Link>
      </div>
    </section>
  );
}
