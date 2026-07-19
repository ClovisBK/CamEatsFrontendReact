import React, {useState} from 'react'
import './styles/Navbar.css'
import { Link, useNavigate } from 'react-router-dom'
import AuthPromptModal from './AuthPromtModal'
import { hasRole } from '../utils/roles'

const Navbar = ({onMenuClick, onSearchClick, currentUser}) => {
    const navigate = useNavigate()
    const [authModal, setAuthModal] = useState({open: false, message: ''})

    function handleShareClick(e){
        e.preventDefault()
        if(!currentUser){
            setAuthModal({open: true, message: 'Sign in to share a recipe'})
            return
        }
        navigate('/create-recipe')
    }
    function closeAuthModal(){
        setAuthModal({open: false, message: ''})
    }

  return (
    <header className='navbar'>
        <button className='hamburger' onClick={onMenuClick} aria-label='Open menu'>
            <span></span>
            <span></span>
            <span></span>
        </button>
        <span className='logo'>CamEats</span>
        {hasRole(currentUser, 'Contributor') && (

        <a className='share-btn' href="/create-recipe" onClick={handleShareClick}>
            <i className='fa-solid fa-plus'></i>
            <span className='share-btn-text'>Share recipe</span>
        </a>
        )

        }
        <div className='navbar-actions'>
            <button className='icon-btn' onClick={onSearchClick} aria-label='Search'>
                <i className='fa-solid fa-magnifying-glass'></i>
            </button>
            <Link to="/profile" className='icon-btn' aria-label='Profile'>
                <i className='fa-regular fa-user'></i>
            </Link>
        </div>

        {authModal.open && (
            <AuthPromptModal
                message={authModal.message}
                redirectPath="/create-recipe"
                onClose={closeAuthModal}
            />
        )}
    </header>
  )
}

export default Navbar
