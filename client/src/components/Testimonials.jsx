const testimonials = [
  { name: 'Sarah, NY', quote: 'Our daughter felt at home from day one. The process was so easy and warm.' },
  { name: 'Daniel, London', quote: 'Fast delivery and lovely quality. Highly recommend!'},
];

export default function Testimonials() {
  return (
    <section className="container-padded mt-16">
      <h2 className="text-2xl font-bold mb-6">Testimonials</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="card p-6">
            <div className="text-5xl leading-none">“</div>
            <div className="-mt-4 text-lg">{t.quote}</div>
            <div className="mt-2 font-semibold">{t.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}


