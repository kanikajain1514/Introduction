import React from 'react'
import Card from "./Cards";
import './Style.css'

function About({ data }) {
  return (
    <div className="container">
      {data.map((item, index) => (
        <Card
          key={index}
          icon={item.icon}
          title={item.title}
          desc={item.desc}
        />
      ))}
    </div>
  );
}

export default About;