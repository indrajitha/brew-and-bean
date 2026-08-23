function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85"
          alt="Cozy coffee shop interior"
        />
      </div>

      <div className="about-content">
        <p className="section-label">OUR STORY</p>

        <h2>
          More than just
          <br />
          <span>coffee.</span>
        </h2>

        <p>
          Brew & Bean started with a simple idea — create a place where
          great coffee and good conversations naturally come together.
        </p>

        <p>
          We carefully source our beans, prepare every cup with
          attention, and pair it with freshly baked treats made for
          slow mornings and long conversations.
        </p>

        <a href="#menu" className="text-link">
          Discover our menu →
        </a>
      </div>
    </section>
  );
}

export default About;