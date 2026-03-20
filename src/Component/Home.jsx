import React from 'react'
import './Style.css'
import image from "./Images/home.png"

function Home() {
  return (
    <div className='image-container'>
        <img src={image} alt="hey" />
        
      <div className='overlay'>
        <h1>BUILDING YOUR  <br/> DIGITAL FUTURE</h1>
        

        <p>Expect Digital Marketing,Customs App Development<br/>
            and Web Development Services to Accerlerate Your Business Growth.
        </p>
         <div className='box'>
        <button className='btn'>Get Started</button>
        <button className='btn'>Contact Us</button>
        </div>
      </div>
    </div>
  )
}

export default Home
