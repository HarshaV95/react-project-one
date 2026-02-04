import './About.css'

function About() {
  return (
    <main className="about">
      <section className="about-hero">
        <h1>About Italian Kitchen</h1>
        <p>
          A celebration of Italian culinary traditions brought to life
          with passion, quality, and the spirit of Italy.
        </p>
      </section>

      <section className="about-content">
        <div>
          <h3>Our Heritage</h3>
          <p>
            Founded in 2010, La Bella Italia honors centuries-old Italian
            family recipes. Our chef trained in Rome and Tuscany, bringing
            authentic flavors and techniques to create unforgettable meals
            that transport you to the Italian countryside.
          </p>
        </div>

        <div>
          <h3>Our Commitment</h3>
          <p>
            We believe in la dolce vita—the sweet life. Every dish is prepared
            with the finest Italian ingredients, organic vegetables, and artisanal
            products imported directly from Italy. We honor tradition while
            celebrating the joy of dining together.
          </p>
        </div>

        <div>
          <h3>Why Choose Us</h3>
          <p>
            At La Bella Italia, you're not just a guest—you're family.
            We create a warm atmosphere where authentic Italian cuisine,
            fine wines, and genuine hospitality come together to create
            memories that last a lifetime.
          </p>
        </div>
      </section>
    </main>
  )
}

export default About
