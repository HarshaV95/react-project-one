import './Home.css'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <h1>Benvenuti to Italian Kitchen</h1>
        <p>
          Experience authentic Italian cuisine passed down through generations.
          From the heart of Italy to your table, savor every moment.
        </p>
        <div className="hero-buttons">
          <Link to="/menu" className="btn btn-primary">Explore Menu</Link>
          <button className="btn btn-secondary">Reserve Your Table</button>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Premium Pizza</h3>
          <p>Authentic Italian pizzas crafted with premium ingredients and traditional recipes. Each pizza is made fresh to order.</p>
        </div>
        <div className="feature-card">
          <h3>Handmade Pasta</h3>
          <p>Freshly made pasta every day with traditional Italian sauces and flavors. Prepared by our master chefs.</p>  
        </div>
        <div className="feature-card">
          <h3>Creamy Risotto</h3>
          <p>Luxurious risotto dishes made with premium Italian ingredients and expertise. A true taste of Italy.</p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-content">
          <h2>About Italian Kitchen</h2>
          <p>
            Welcome to Italian Kitchen, where we bring the authentic flavors of Italy to your plate. 
            Our restaurant is dedicated to serving traditional Italian cuisine with a modern touch. 
            Every dish is prepared with passion, using the finest ingredients sourced from trusted suppliers.
          </p>
          <p>
            Our chefs are trained in authentic Italian cooking methods, ensuring that every bite 
            transports you to the heart of Italy. Whether you're craving a classic Margherita pizza, 
            a creamy Pasta Carbonara, or an elegant Risotto, we have something for everyone.
          </p>
          <Link to="/about" className="btn btn-link">Learn More About Us</Link>
        </div>
      </section>

      <section className="cta-section">
        <h2>Experience Italian Excellence</h2>
        <p>Join us for an unforgettable dining experience</p>
        <div className="cta-buttons">
          <Link to="/menu" className="btn btn-primary-light">View Menu</Link>
          <Link to="/contact" className="btn btn-secondary-light">Contact Us</Link>
        </div>
      </section>
    </main>
  )
}

export default Home
