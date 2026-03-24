import React from 'react'
import './styles/Navbar.css'

const Navbar = ({onMenuClick, onSearchClick}) => {
  return (
    <header className='navbar'>
        <button className='hamburger' onClick={onMenuClick} aria-label='Open menu'>
            <span></span>
            <span></span>
            <span></span>
        </button>
        <span className='logo'>CamEats</span>
        <a href="#" className='share-btn'>
            <i className='fa-solid fa-plus'></i>
            <span className='share-btn-text'>Share recipe</span>
        </a>
        <div className='navbar-actions'>
            <button className='icon-btn' onClick={onSearchClick} aria-label='Search'>
                <i className='fa-solid fa-magnifying-glass'></i>
            </button>
            <button className='icon-btn' aria-label='Profile'>
                <i className='fa-regular fa-user'></i>
            </button>
        </div>
    </header>
  )
}

export default Navbar
