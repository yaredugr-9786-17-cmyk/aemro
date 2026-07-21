'use client';

const steps = [
  {
    number: '01',
    title: 'Tell us what you need.',
    description:
      'Share your subject, grade level, and schedule preferences. It takes less than 3 minutes.',
    icon: '👤',
  },
  {
    number: '02',
    title: 'We match you with qualified tutors.',
    description:
      'Our team reviews your request and connects you with verified, admin-approved tutors.',
    icon: '🎯',
  },
  {
    number: '03',
    title: 'Start learning and improve your results.',
    description:
      'Meet your tutor, set your schedule, and begin your personalized learning journey.',
    icon: '📝',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-6 bg-dark">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-bold tracking-widest mb-4">HOW IT WORKS</p>
          <h2 className="text-4xl md:text-5xl font-bold">Three simple steps.</h2>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="card border-l-4 border-l-primary hover:border-l-primary transition">
              {/* Icon */}
              <div className="text-5xl mb-6 opacity-50">{step.icon}</div>

              {/* Number */}
              <div className="text-6xl font-bold text-primary mb-4 opacity-30">{step.number}</div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
