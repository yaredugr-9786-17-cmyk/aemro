'use client';

const reasons = [
  { icon: '✓', title: 'Verified Tutors' },
  { icon: '✓', title: 'Affordable Lessons' },
  { icon: '✓', title: 'Online & In-Person' },
  { icon: '✓', title: 'Flexible Scheduling' },
  { icon: '✓', title: 'Fast Matching' },
];

export default function WhyAemro() {
  return (
    <section className="py-20 px-6 bg-dark">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-bold tracking-widest mb-4">WHY AEMRO</p>
          <h2 className="text-4xl md:text-5xl font-bold">Why Choose AEMRO?</h2>
        </div>

        {/* Reasons List */}
        <div className="space-y-6">
          {reasons.map((reason) => (
            <div key={reason.title} className="card flex items-center gap-6">
              <div className="text-primary text-4xl font-bold">{reason.icon}</div>
              <h3 className="text-2xl font-semibold">{reason.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
