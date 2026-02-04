import { Link } from "react-router-dom";
import "./Menu.css";

function Menu() {
  return (
    <main className="menu-container">
      <h1>Our Menu Categories</h1>
      <p className="menu-sub">Select a category to explore our delicious Italian dishes</p>

      <div className="menu-categories">
        <Link to="/menu/pizza" className="category-card">
          <div className="category-image pizza-bg">
            <h2>Pizza</h2>
          </div>
          <p>Traditional and modern pizza selections</p>
        </Link>

        <Link to="/menu/pasta" className="category-card">
          <div className="category-image pasta-bg">
            <h2> Pasta</h2>
          </div>
          <p>Handmade pasta with authentic sauces</p>
        </Link>

        <Link to="/menu/risotto" className="category-card">
          <div className="category-image risotto-bg">
            <h2>Risotto</h2>
          </div>
          <p>Creamy risotto with premium ingredients</p>
        </Link>

      </div>
    </main>
  );
}

export default Menu;
