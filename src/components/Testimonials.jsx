function Testimonials() {
  const testimonials = [
    {
      initials: "AS",
      name: "Ananya S.",
      role: "Regular Customer",
      text: "The perfect place to spend a slow Sunday morning. The coffee is excellent and the atmosphere is even better.",
    },
    {
      initials: "RK",
      name: "Rahul K.",
      role: "Coffee Enthusiast",
      text: "I've tried almost everything on the menu. Their cappuccino and chocolate croissant are my absolute favorites.",
      featured: true,
    },
    {
      initials: "NM",
      name: "Nisha M.",
      role: "Freelancer",
      text: "A beautiful little café with genuinely friendly people. It's become my favorite place to work and relax.",
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonial-heading">
        <p className="section-label">FROM OUR CUSTOMERS</p>

        <h2>
          Good coffee
          <br />
          <span>speaks for itself.</span>
        </h2>
      </div>

      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <div
            className={`testimonial-card ${
              testimonial.featured ? "featured-testimonial" : ""
            }`}
            key={testimonial.name}
          >
            <div className="stars">★★★★★</div>

            <p>"{testimonial.text}"</p>

            <div className="customer">
              <div className="customer-avatar">
                {testimonial.initials}
              </div>

              <div>
                <strong>{testimonial.name}</strong>
                <small>{testimonial.role}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;