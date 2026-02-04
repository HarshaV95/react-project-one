import { Link, useNavigate } from "react-router-dom"
import "./Contact.css"

function Contact() {

  const navigate = useNavigate();

  function handle(){

    navigate("/home")

  }

  return (
    <main className="contact">
      <section className="contact-hero">
        <h1>Reserve Your Table</h1>
        <p>
          Join us for an authentic Italian dining experience.
          We look forward to welcoming you to Italian Kitchen.
        </p>
      </section>

      <section className="contact-content">
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="date" placeholder="Preferred Date" />
          <input type="time" placeholder="Preferred Time" />
          <input type="number" placeholder="Number of Guests" min="1" />
          <textarea placeholder="Special Requests (e.g., Dietary preferences)" rows="5"></textarea>
          <button type="submit">Reserve Now</button>
        </form>

        <div className="contact-info">
          <h3>Contact Us</h3>
          <p>mail: ciao@italiankitchen.com</p>
          <p>Phone: +1 (555) 123-PASTA</p>
          <p>Address: 456 Rome Street, Italian Village, NY 10001</p>
          <p>Hours: Tue-Thu 5PM-10PM | Fri-Sat 5PM-11PM | Sun 5PM-9PM</p>
        </div>
      </section>

    </main>
  )
}

export default Contact
