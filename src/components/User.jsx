import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./User.css";

function User() {
    const [data, upData] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/todos')
            .then(response => response.json())
            .then(json => upData(json))
            
    }, []);

    return (
        <main className="users-container">
            <h1>⭐ Customer Reviews</h1>
            <div className="cards-grid">
                {data.map(item => (    
                    <div key={item.id} className="card">
                        <div className="card-id">Review #{item.id}</div>
                        <h3>{item.title}</h3>
                        <div className="card-status">
                            Rating: {item.completed ? " ⭐⭐⭐⭐⭐ (5 Stars)" : "⭐⭐⭐⭐ (4 Stars)"}
                        </div>

                        <Link to={`/users/${item.id}`}><button>Read Full Review</button></Link>
                    </div>
                ))}
            </div>
        </main>
    )
}


export default User