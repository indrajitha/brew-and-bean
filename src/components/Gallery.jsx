function Gallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85",
      alt: "Coffee shop interior",
      large: true,
    },
    {
      src: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=85",
      alt: "Fresh coffee",
    },
    {
      src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=85",
      alt: "Cafe seating area",
    },
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=85",
      alt: "Cafe interior",
    },
    {
      src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=85",
      alt: "Coffee cup",
    },
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-heading">
        <p className="section-label">A GLIMPSE INSIDE</p>

        <h2>
          Come in.
          <br />
          <span>Stay awhile.</span>
        </h2>
      </div>

      <div className="gallery-grid">
        {images.map((image, index) => (
          <div
            className={`gallery-item ${
              image.large ? "gallery-large" : ""
            }`}
            key={index}
          >
            <img src={image.src} alt={image.alt} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;