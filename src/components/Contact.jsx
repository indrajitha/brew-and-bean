function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-content">
        <p className="section-label">COME SAY HELLO</p>

        <h2>
          Your table
          <br />
          <span>is waiting.</span>
        </h2>

        <p className="contact-description">
          Whether you're catching up with friends, working on your next
          big idea, or simply looking for a great cup of coffee, we'd
          love to have you.
        </p>

        <div className="contact-details">
          <div>
            <span>LOCATION</span>
            <p>
              Main Road,
              <br />
              Irinjalakuda, Kerala
            </p>
          </div>

          <div>
            <span>OPENING HOURS</span>
            <p>
              Mon – Sun
              <br />
              8:00 AM – 10:00 PM
            </p>
          </div>

          <div>
            <span>CONTACT</span>
            <p>
              +91 98765 43210
              <br />
              hello@brewandbean.com
            </p>
          </div>
        </div>

        <a
          href="https://www.google.com/maps"
          target="_blank"
          rel="noreferrer"
          className="primary-button contact-button"
        >
          Get Directions →
        </a>
      </div>

      <div className="contact-map">
        <div className="map-overlay">
          <span>☕</span>
          <strong>Brew & Bean</strong>
          <small>Find us here</small>
        </div>
      </div>
    </section>
  );
}

export default Contact;