'use client';

import Link from 'next/link';

const subjects = [
  { name: 'Mathematics', icon: '📐', color: 'from-blue-600 to-blue-700' },
  { name: 'Physics', icon: '⚛️', color: 'from-purple-600 to-purple-700' },
  { name: 'Chemistry', icon: '⚗️', color: 'from-teal-600 to-teal-700' },
  { name: 'Biology', icon: '🧬', color: 'from-green-600 to-green-700' },
  { name: 'English', icon: '📚', color: 'from-gray-600 to-gray-700' },
  { name: 'SAT', icon: '🎓', color: 'from-red-600 to-red-700' },
  { name: 'University Courses', icon: '🖥️', color: 'from-blue-600 to-blue-700' },
  { name: 'Programming', icon: '💻', color: 'from-cyan-600 to-cyan-700' },
];

export default function Subjects() {
  return (
    <section className="py-20 px-6 bg-dark-light">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-bold tracking-widest mb-4">SUBJECTS</p>
          <h2 className="text-4xl md:text-5xl font-bold">Find tutors across all subjects</h2>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {subjects.map((subject) => (
            <div
              key={subject.name}
              className={`bg-gradient-to-br ${subject.color} rounded-lg p-8 text-center hover:shadow-lg hover:scale-105 transition cursor-pointer`}
            >
              <div className="text-4xl mb-4">{subject.icon}</div>
              <h3 className="text-xl font-semibold text-white">{subject.name}</h3>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Link href="/find-tutor" className="btn-primary">
            Browse All Tutors
          </Link>
        </div>
      </div>
    </section>
  );
}
