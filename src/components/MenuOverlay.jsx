import React, { useEffect, useRef, useState} from 'react'
import './styles/MenuOverlay.css'
import { Link, useNavigate } from 'react-router-dom'
import { hasRole } from '../utils/roles'

const categoryIcons = {
    'Soups': 'fa-solid fa-bowl-food',
    'Main Dishes': 'fa-solid fa-utensils',
    'Breakfast': 'fa-solid fa-egg',
    'Snacks': 'fa-solid fa-cookie-bite',
    'Beverages': 'fa-solid fa-mug-hot',
}
const defaultIcon = 'fa-solid fa-utensils'

const MenuOverlay = ({isOpen, focusSearch, onClose, categories, healthConditions, currentUser, onLogout}) => {
    const searchRef = useRef(null)
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if(isOpen && focusSearch){
            const timer = setTimeout(() => {
                searchRef.current?.focus()
            }, 320);
            return () => clearTimeout(timer)
        }
    }, [isOpen, focusSearch])

    useEffect(() =>{
        function handleKeyDown(e) {
            if(e.key === 'Escape') onClose()
        }
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    useEffect(() => {
        if(!isOpen){
            setSearchTerm('');
        }
    }, [isOpen]);

    function handleSearch(){
        const trimmed = searchTerm.trim();
        if(!trimmed) return;
        onClose();
        navigate(`/search?q=${encodeURIComponent(trimmed)}`)
    }
    function handleSearchKeyDown(e) {
        if(e.key === 'Enter'){
            handleSearch();
        }
    }

    function handleCategoryClick(categoryId){
        onClose();
        navigate(`/recipes?categoryId=${categoryId}`)
        
    }
    function handleHealthConditionClick(conditionId){
        onClose();
        navigate(`recipes?healthConditionId=${conditionId}`)
    }
  return (
    <div className={`overlay ${isOpen ? 'overlay--open' : ''}`}>
        <div className='overlay-header'>
            <button className='close-btn' onClick={onClose} aria-label='Close menu'>
                <i className='fa-solid fa-xmark'></i>
            </button>
            <span className='logo'>CamEats</span>
        </div>

        <div className="search-bar">
            <i className='fa-solid fa-magnifying-glass search-bar-icon'></i>
            <input 
                type="text"
                ref={searchRef}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder='Search recipes, ingredients...'
             />
             {searchTerm.trim() && (
                <button className='search-submit-btn' onClick={handleSearch} aria-label='Search'>
                    <i className='fa-solid fa-arrow-right'></i>
                </button>
             )}
        </div>
        <nav className='overlay-menu'>
            <Link to="/" className='nav-link' onClick={onClose}>
            <i className='fa-solid fa-house'></i>
             Home
            </Link>
            <Link to="/saved-recipes" className='nav-link' onClick={onClose}>
            <i className='fa-regular fa-heart'></i>
             Save recipes
            </Link>
            {hasRole(currentUser, 'Contributor') && (
                <Link to="/my-recipes" className='nav-link' onClick={onClose}>
                    <i className='fa-solid fa-book-open'></i>
                    My recipes
                </Link>
            )}
            <Link to="/profile" className='nav-link' onClick={onClose}>
            <i className='fa-regular fa-user'></i>
             My Profile
            </Link>
        </nav>
        
        <hr className='divider'/>

        <div className="menu-group">
            <p className='group-title'>Categories</p>
            {categories.map((cat) => (
                <button 
                    key={cat.id}
                    className='group-item'
                    onClick={() => handleCategoryClick(cat.id)}
                >
                    <span className='group-item-left'>
                        <span className='group-icon orange'>
                            <i className={categoryIcons[cat.name] || defaultIcon}></i>
                        </span>
                    {cat.name}
                    </span>
                    <span className='count'>{cat.recipeCount}</span>
                </button>
            ))}
        </div>

        <hr className='divider'/>

        <div className='menu-group'>
            <p className='group-title'>Health & Diet</p>

             {healthConditions.map((condition) => (
                    <button
                        key={condition.id}
                        className='group-item'
                        onClick={() => handleHealthConditionClick(condition.id)}
                    >
                        <span className='group-item-left healths'>
                            <span className='group-icon green'>
                                <i className={condition.icon || 'fa-solid fa-heart'}></i>
                            </span>
                            {condition.name}
                        </span>
                        <span className='count health' >{condition.recipeCount}</span>
                    </button>
                ))}
        </div>
        <hr  className='divider'/>

        <div className='overlay-auth'>
            {currentUser ? (
                <button className='btn-outline' onClick={() => {onLogout(); onClose();}}>
                    <i className='fa-solid fa-right-from-bracket'></i>Logout
                </button>
            ) : (
                <>
                    <Link to="/login" className='btn-primary' onClick={onClose}>Sign in</Link>
                     <Link to="/register" className='btn-outline' onClick={onClose}>Create account</Link>
                </>
            )}
            
        </div>
        <hr  className='divider'/>

        <div className="overlay-footer-links">
            <a href="#">About CamEats</a>
            <a href="#">Contact</a>
            <a href="#">Privacy policy</a>
        </div>
        <p className='overlay-copyright'><i className='fa-regular fa-copyright'></i>{new Date().getFullYear()}</p>
    </div>
  )
}

export default MenuOverlay
