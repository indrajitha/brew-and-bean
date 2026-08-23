function WhyUs() {
  const reasons = [
    {
      number: "01",
      title: "Quality Beans",
      description:
        "We carefully select beans from trusted growers and roast them to bring out their natural character.",
    },
    {
      number: "02",
      title: "Fresh Every Day",
      description:
        "Every drink and pastry is prepared fresh, so every visit feels just a little bit special.",
    },
    {
      number: "03",
      title: "A Place to Stay",
      description:
        "Come for the coffee, stay for the atmosphere. Work, meet friends, or simply slow down.",
    },
  ];

  return (
    <section className="why-section">
      <div className="why-heading">
        <p className="section-label">WHY BREW & BEAN</p>

        <h2>
          Made with
          <br />
          <span>intention.</span>
        </h2>
      </div>

      <div className="why-grid">
        {reasons.map((reason) => (
          <div className="why-card" key={reason.number}>
            <span className="why-icon">{reason.number}</span>

            <h3>{reason.title}</h3>

            <p>{reason.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyUs;