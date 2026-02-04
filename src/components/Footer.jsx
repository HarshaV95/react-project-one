import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h3>Italian Kitchen</h3>
        <p>
          Authentic Italian cuisine bringing the warmth and flavors of Italy
          to your table with passion, tradition, and exceptional hospitality.
        </p>
      </div>

      <div className="footer-links">
        <div>
          <h4>Restaurant</h4>
          <p>About Us</p>
          <p>Menu</p>
          <p>Reservations</p>
        </div>

        <div>
          <h4>Our Menu</h4>
          <p>Pasta Classiche</p>
          <p>Risotto & Pesce</p>
        </div>

        <div>
          <h4>Support</h4>
          <p>FAQs</p>
          <p>Privacy Policy</p>
          <p>Terms of Service</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Italian Kitchen. All rights reserved. Buon Appetito! 🍝</p>
      </div>
    </footer>
  )
}

export default Footer
