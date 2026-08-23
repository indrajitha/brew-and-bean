function Hero() {
  return (
    <main className="hero">
      <div className="hero-content">
        <p className="eyebrow">EST. 2020 · IRINJALAKUDA</p>

        <h1>
          Good coffee.
          <br />
          <span>Good moments.</span>
        </h1>

        <p className="hero-description">
          A cozy corner for carefully brewed coffee, fresh pastries,
          and conversations worth staying for.
        </p>

        <div className="hero-buttons">
          <a href="#menu" className="primary-button">
            Explore Menu
          </a>

          <a href="#about" className="secondary-button">
            Our Story →
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="image-overlay"></div>

        <div className="hero-badge">
          <span>☕</span>

          <div>
            <strong>Freshly Brewed</strong>
            <small>Every single day</small>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Hero;