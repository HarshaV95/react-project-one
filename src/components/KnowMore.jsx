import React, { useEffect, useState } from "react"
import { useParams } from 'react-router-dom'

function KnowMore(){
    const {id} = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
            .then(response => response.json())
            .then(json => {
                setUser(json);
                setLoading(false);
            })
    }, [id]);

    if(loading) return <div>Loading...</div>
    if(!user) return <div>User not found</div>

    return(
        <div>
            <h1>Review #{user.id}</h1>
            <p><strong>Comment:</strong> {user.title}</p>
            <p><strong>Rating:</strong> {user.completed ? "⭐⭐⭐⭐⭐ (5 Stars)" : "⭐⭐⭐⭐ (4 Stars)"}</p>
            <p><strong>Recommendation:</strong> {user.completed ? "Highly Recommended" : "Recommended"}</p>
        </div>
    )
}

export default KnowMore