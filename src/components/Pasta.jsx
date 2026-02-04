import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import menuData from "../data/menu.json";
import "./MenuItems.css";

function Pasta() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setItems(menuData.pasta);
  }, []);

  return (
    <main className="menu-items-container">
      <button className="back-btn" onClick={() => navigate("/menu")}>
        ← Back to Menu
      </button>

      <h1>Pasta Selection</h1>
      <p className="menu-description">Handmade pasta with traditional Italian sauces</p>

      <div className="items-grid">
        {items.map(item => (
          <div key={item.id} className="item-card">
            <img src={item.image} alt={item.name} className="item-image" />
            <h3>{item.name}</h3>
            <p className="item-description">{item.description}</p>
            <p className="item-price">{item.price}</p>
            <button className="order-btn">Order Now</button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Pasta;
