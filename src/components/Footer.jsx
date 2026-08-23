function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">
            Brew<span>&</span>Bean
          </div>

          <p>
            Good coffee.
            <br />
            Good moments.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <a href="#about">About</a>
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
          </div>

          <div>
            <span>CONNECT</span>
            <a href="#contact">Contact</a>
            <a href="#contact">Instagram</a>
            <a href="#contact">WhatsApp</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Brew & Bean. All rights reserved.</p>
        <p>Made with ☕ in Kerala.</p>
      </div>
    </footer>
  );
}

export default Footer;