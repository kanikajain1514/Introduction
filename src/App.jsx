import { useState } from 'react'
import Header from './Component/Header'
import Home from './Component/Home'
import About from './Component/About'
import { FaGlobe, FaMobileAlt, FaBolt } from "react-icons/fa";
import Footer from './Component/Footer'


function App() {
  
  const menu=[
    {name:"Home",path:"/"},
    {name:"About",path:"/about"},
    {name:"Services",path:"/services"},
    {name:"Contact",path:"/contact"}

  ];


   const cardData = [
    {
      icon: <FaGlobe size={90} color="#38bdf8" />,
      title: "Web Development",
      desc: " Build modern websites and dynamic web applications using the latest technologies and frameworks."
    },
    {
      icon: <FaMobileAlt size={90} color="#38bdf8" />,
      title: "App Development",
      desc: "Create mobile apps for iOS and Android platforms, delivering seamless user experiences and robust functionality."
    },
    {
      icon: <FaBolt size={90} color="#38bdf8" />,
      title: "Digital Marketing",
      desc: "Drive growth and increase visibility through targeted digital marketing strategies."
    }
  ];


  return (
    <>
    <div>
      <Header
      appName="JAINONE DECOR"
      menuItems={menu}
      />
      </div>
      
      <Home />
  

    <About data={cardData}/>

    <Footer />
    </>

  )
}

export default App
