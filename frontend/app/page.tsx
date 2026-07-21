'use client';

import Hero from '@/components/sections/Hero';
import HowItWorks from '@/components/sections/HowItWorks';
import Subjects from '@/components/sections/Subjects';
import WhyAemro from '@/components/sections/WhyAemro';

export default function Home() {
  return (
    <main className="w-full">
      <Hero />
      <HowItWorks />
      <Subjects />
      <WhyAemro />
    </main>
  );
}
