import React from 'react'
import './Style.css'

function Header({ appName, menuItems }) {
  return (
    <nav className='navbar'>
    <div className='logo'>
      <h1>{appName}</h1>
    </div>
      
        
            <ul className='menu'>
            
                {menuItems.map((item) => (
                    <li key={item.name}>
                        <a href={item.path}>{item.name}</a>
                    </li>

                ))}
            
            </ul>
            
        

    
    
    </nav>

  )
}

export default Header
