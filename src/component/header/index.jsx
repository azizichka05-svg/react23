import React from 'react'
import "../header/style.css"

function Header() {
  return (
    <>
      <div className="header">
        <div className="container">
          <div className="header_container">
            <div className="logo">bekas.n</div>
            <nav className="navbar">
              <a href="#">Главная</a>
              <a href="#">Контакты</a>
              <a href="#">Цены и акции</a>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header;
