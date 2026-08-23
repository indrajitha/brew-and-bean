function Menu() {
  const menuItems = [
    {
      number: "01",
      name: "Classic Latte",
      description:
        "Smooth espresso with steamed milk and a delicate layer of foam.",
      price: "₹160",
    },
    {
      number: "02",
      name: "Caramel Cappuccino",
      description:
        "Rich espresso, velvety foam and a touch of house-made caramel.",
      price: "₹190",
      featured: true,
    },
    {
      number: "03",
      name: "Cold Brew",
      description:
        "Slow-steeped for 18 hours for a smooth, refreshing finish.",
      price: "₹180",
    },
    {
      number: "04",
      name: "Chocolate Croissant",
      description:
        "Flaky, buttery pastry filled with rich Belgian chocolate.",
      price: "₹140",
    },
  ];

  return (
    <section className="menu-section" id="menu">
      <div className="section-heading">
        <div>
          <p className="section-label">OUR MENU</p>

          <h2>
            Something for
            <br />
            <span>every mood.</span>
          </h2>
        </div>

        <p className="menu-intro">
          From your first coffee of the morning to an evening treat,
          there's always something waiting for you.
        </p>
      </div>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div
            className={`menu-card ${item.featured ? "featured" : ""}`}
            key={item.number}
          >
            <div className="menu-number">{item.number}</div>

            <h3>{item.name}</h3>

            <p>{item.description}</p>

            <strong>{item.price}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;