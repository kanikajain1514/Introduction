import React from 'react'
import './Style.css'
function Card({ icon, title, desc }) {
  return (
    <div className="card">
      <div className="icon">{icon}</div>
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
  );
}

export default Card;