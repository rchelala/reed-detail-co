const stats = [
  { value: "500+", label: "Jobs Completed" },
  { value: "100%", label: "Satisfaction Guarantee" },
  { value: "5★", label: "Average Rating" },
  { value: "Same-Week", label: "Scheduling Available" },
];

export default function Stats() {
  return (
    <section className="bg-brand-orange py-16">
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl sm:text-5xl font-extrabold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-orange-100 font-medium text-sm uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
