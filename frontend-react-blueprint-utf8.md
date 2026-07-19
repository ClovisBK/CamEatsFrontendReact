
=== FILE: \src\api\axiosInstance.js ===

import axios from "axios"

const axiosInstance = axios.create({
    baseURL: "https://localhost:7070/api"
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('cameats_token')
        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor for clearing expired tokens
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if(error.response?.status === 401){
            localStorage.removeItem(Ã§ameats_token)
            localStorage.removeItem(Ã§ameats_user)
            window.__cameats_logout?.()
            window.dispatchEvent(new CustomEvent('session-expired'))
        }
        return Promise.reject(error)
    }
)
export default axiosInstance;

=== FILE: \src\components\styles\AuthPromptModal.css ===

.auth-modal-backdrop{
    position: fixed;
    inset: 0;
    background-color: rgba(28, 28, 28, 0.6);
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.auth-modal {
  background-color: #ffffff;
  border-radius: 16px;
  padding: 32px 24px;
  width: 100%;
  max-width: 360px;
  position: relative;
  animation: slideUp 0.25s ease;
}

@keyframes slideUp {
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.auth-modal-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: none;
  border: none;
  cursor: pointer;
  color: #888888;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;
}

.auth-modal-close:hover {
  background-color: #F2E8D5;
  color: #1C1C1C;
}

.auth-modal-icon {
  width: 56px;
  height: 56px;
  background-color: rgba(199, 91, 42, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  font-size: 22px;
  color: #C75B2A;
}

.auth-modal-title {
  font-size: 18px;
  font-weight: 500;
  color: #1C1C1C;
  text-align: center;
  margin-bottom: 8px;
}

.auth-modal-message {
  font-size: 14px;
  color: #888888;
  text-align: center;
  line-height: 1.6;
  margin-bottom: 24px;
}

.auth-modal-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.auth-modal-btn-primary {
  display: block;
  text-align: center;
  background-color: #C75B2A;
  color: #ffffff;
  padding: 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: opacity 0.2s;
}

.auth-modal-btn-primary:hover {
  opacity: 0.9;
}

.auth-modal-btn-outline {
  display: block;
  text-align: center;
  background-color: transparent;
  color: #C75B2A;
  border: 1.5px solid #C75B2A;
  padding: 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s;
}

.auth-modal-btn-outline:hover {
  background-color: rgba(199, 91, 42, 0.05);
}

=== FILE: \src\components\styles\MenuOverlay.css ===

.overlay{
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow-y: auto;
    background-color: var(--cream);
    z-index: 100;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
}
.overlay--open{
    transform: translateX(0);
}

.overlay-header{
    display: flex;
    align-items: center;
    gap: 15px;
    background-color: var(--spice);
    padding: 14px 16px;
    position: sticky;
    top: 0;
}
.overlay-header .logo{
    font-size: 20px;
    font-weight: 500;
    color: var(--white);
}
.close-btn{
    width: 36px;
    height: 36px;
    align-items: center;
    display: flex;
    justify-content: center;
    color: var(--white);
    font-size: 18px;
    border: 50%;
    transition: background-color 0.2s;

}

.close-btn:hover{
    background-color: rgba(255,255,255, 0.15);
}
.search-bar{
    display: flex;
    align-items: center;
    gap: 10px;
    background-color: var(--white);
    border: 1px solid var(--groundnut);
    border-radius: var(--radius-md);
    padding: 11px 14px;
    margin: 16px;
    color: var(--muted);
}
.search-bar input{
    border: none;
    outline: none;
    font-size: 15px;
    color: var(--charcoal);
    background: transparent;
    width: 100%;
    font-family: inherit;
}
.search-submit-btn{
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    background-color: var(--spice);
    color: var(--white);
    border: none;
    border-radius: 50%;
    cursor: pointer;
    flex-shrink: 0;
    transition: opacity 0.2s;
}
.search-submit-btn:hover{
    opacity: 0.85;
}
.search-bar input::placeholder{
    color: var(--muted);
}

.overlay-nav{
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 0 16px;
}
.nav-link{
    display: flex;
    gap: 12px;
    align-items: center;
    padding: 12px;
    border-radius: var(--radius-md);
    font-size: 14px;
    color: var(--charcoal);
    transition: background-color 0.2s;
}

.nav-link i{
    width: 18px;
    text-align: center;
    font-size: 16px;
}
.nav-link:hover{
    background-color: var(--groundnut);
}
.nav-link.active{
    background-color: rgba(199, 91, 42, 0.1);
    color: var(--spice);
}
.divider{
    border: none;
    border-top: 1px solid var(--groundnut);
    margin: 14px 16px;
}

.menu-group{
    padding: 0 16px;
}
.group-title{
    font-size: 11px;
    font-weight: 500;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 6px;
}
.group-item{
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px;
    border-radius: var(--radius-md);
    font-size: 14px;
    color: var(--charcoal);
    transition: background-color 0.2s;
    width: 100%;
}
.group-item:hover{
    background-color: var(--groundnut);
}
.group-item-left{
    display: flex;
    align-items: center;
    gap: 12px;
}

.group-icon{
    width: 32px;
    height: 32px;
    border-radius: var(--radius-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    flex-shrink: 0;
}

.group-icon.orange{
    background: rgba(232, 144, 58, 0.15);
    color: var(--spice);
}
.group-icon.green{
    background-color: rgba(45, 106, 79, 0.12);
    color: var(--forest);
}

.count{
    font-size: 12px;
    color: var(--muted);
}

.overlay-auth{
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 0 16px;
}
.btn-primary{
    display: block;
    text-align: center;
    background-color: var(--spice);
    color: var(--white);
    padding: 13px;
    border-radius: var(--radius-md);
    font-size: 14px;
    font-weight: 500;
    transition: opacity 0.2s;
}
.btn-primary:hover{
    opacity: 0.9;
}
.btn-outline{
    display: block;
    text-align: center;
    background-color: transparent;
    color: var(--spice);
    border: 1.5px solid var(--spice);
    border-radius: var(--radius-md);
    padding: 13px;
    font-size: 14px;
    font-weight: 500;
    transition: background-color 0.2s;
}
.btn-outline:hover{
    background-color: rgba(199, 91, 42, 0.05);
}

.overlay-footer-links{
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 6px 20px;
    padding: 0 16px;
}

.overlay-footer-links a{
    font-size: 13px;
    color: var(--muted);
    transition: color 0.2s;
}
.overlay-footer-links a:hover{
    color: var(--spice);
}

.overlay-copyright{
    text-align: center;
    font-size: 12px;
    color: #aaaaaa;
    padding: 12px 16px 32px;
}

@media (min-width: 690px){
    .overlay{
        width: 380px;
        box-shadow: 4px 0 24px rgba(0,0,0, 0.1);
    }
}
@media (min-width: 1024px){
    .overlay{
        width: 420px;
    }
}

=== FILE: \src\components\styles\Navbar.css ===

.navbar{
    background-color: var(--spice);
    padding: 14px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 50;
}
.logo{
    font-size: 18px;
    font-weight: 500;
    color: var(--white);
}
.hamburger{
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
    width: 36px;
    height: 36px;
    padding: 6px;
    
}
.hamburger span{
    display: block;
    height: 2px;
    width: 100%;
    background-color: var(--white);
    border-radius: 2px;
    
}
.navbar-actions{
    display: flex;
    align-items: center;
    gap: 8px;
}
.icon-btn{
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: var(--white);
    border-radius: 50%;
    font-size: 16px;
    transition: background-color 0.2s;
}
.icon-btn:hover{
    background-color: rgba(255, 255, 255, 0.15);
}
.share-btn{
    display: flex;
    align-items: center;
    gap: 6px;
    background-color: var(--white);
    color: var(--spice);
    padding: 8px 14px;
    border-radius: var(--radius-full);
    font-size: 13px;
    font-weight: 500;
    transition: opacity 0.2s;
    white-space: nowrap;
}
.share-btn i{
    font-size: 16px;
}
.share-btn-text{
    display: none;
}


/*  TABLET VIEW*/
@media(min-width: 690px){
    .navbar{
        padding: 16px 32px;
    }
    .logo{
        font-size: 20px;
    }
    .share-btn-text{
        display: inline;
    }
}

@media(min-width: 1024px){
    .navbar{
        padding: 18px 48px;
    }
    .logo{
        font-size: 22px;
    }
}

=== FILE: \src\components\AuthPromtModal.jsx ===

import { Link } from 'react-router-dom'
import './styles/AuthPromptModal.css'

const AuthPromptModal = ({ message, onClose, redirectPath }) => {
    return (
        <div className="auth-modal-backdrop" onClick={onClose}>
            <div
                className="auth-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button className="auth-modal-close" onClick={onClose}>
                    <i className="fa-solid fa-xmark"></i>
                </button>

                <div className="auth-modal-icon">
                    <i className="fa-solid fa-lock"></i>
                </div>

                <h3 className="auth-modal-title">Sign in required</h3>
                <p className="auth-modal-message">{message}</p>

                <div className="auth-modal-actions">
                    <Link
                        to={`/login${redirectPath ? `?redirect=${redirectPath}` : ''}`}
                        className="auth-modal-btn-primary"
                        onClick={onClose}
                    >
                        Sign in
                    </Link>
                    <Link
                        to={`/register${redirectPath ? `?redirect=${redirectPath}` : ''}`}
                        className="auth-modal-btn-outline"
                        onClick={onClose}
                    >
                        Create account
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default AuthPromptModal

=== FILE: \src\components\MenuOverlay.jsx ===

import React, { useEffect, useRef, useState} from 'react'
import './styles/MenuOverlay.css'
import { Link, useNavigate } from 'react-router-dom'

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
            <Link to="#" className='nav-link' onClick={onClose}>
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

=== FILE: \src\components\Navbar.jsx ===

import React, {useState} from 'react'
import './styles/Navbar.css'
import { Link, useNavigate } from 'react-router-dom'
import AuthPromptModal from './AuthPromtModal'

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
        <a className='share-btn' href="/create-recipe" onClick={handleShareClick}>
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

=== FILE: \src\pages\styles\AuthPage.css ===

/* AUTH PAGE */

.auth-page{
    min-height: calc(100vh - 60vh);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px 16px;
    background-color: var(--auth-background);
}

.auth-card{
    width: 100%;
    max-width: 440px;
    background-color: var(--white);
    border-radius: 16px;
    border: 1px solid var(--groundnut);
    padding: 32px 24px;
}

/* HEADER */

.auth-header{
    text-align: center;
    margin-bottom: 24px;
}
.auth-logo-circle{
    width: 60px;
    height: 60px;
    background-color: rgba(199, 91, 42, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 14px;
    font-size: 24px;
    color: var(--spice);
}

.auth-title{
    font-size: 20px;
    font-weight: 500;
    color: var(--charcoal);
    margin-bottom: 6px;
}

.auth-subtitle{
    font-size: 14px;
    color: var(--muted);
    line-height: 1.5;
}

/* ERROR */
.auth-error{
    display: flex;
    align-items: center;
    gap: 8px;
    background-color: rgba(199, 91, 42, 0.09);
    color: var(--spice);
    font-size: 13px;
    padding: 10px 14px;
    border-radius: 10px;
    margin-bottom: 16px;
    line-height: 1.5;
}
.auth-error i{
    flex-shrink: 0;
    font-size: 14px;
}
.auth-success{
    display: flex;
    align-items: center;
    gap: 8px;
    background-color: rgba(45, 106, 79, 0.08);
    color: #2d6a4f;
    font-size: 13px;
    padding: 10px 14px;
    border-radius: 10px;
    margin-bottom: 16px;
}
.auth-success i{
    flex-shrink: 0;
    font-size: 14px;
}
/* FORM */
.auth-form{
    display: flex;
    flex-direction: column;
    gap: 14px;
}
.form-row{
    display: grid;
    grid-template-columns:  repeat(2, 1fr);
    gap: 10px;
    
}

.form-field{
    display: flex;
    flex-direction: column;
    gap: 6px;
}
.form-field label{
    font-size: 13px;
    font-weight: 500;
    color: #555555;
}

/* INPUT WRAPPER */
.input-wrap{
    display: flex;
    align-items: center;
    gap: 10px;
    background-color: var(--auth-background);
    border: 1px solid var(--groundnut);
    border-radius: 10px;
    padding: 11px 14px;
    transition: border-color 0.2s;
}
.input-wrap:focus-within{
    border-color: var(--spice);
    background-color: var(--white);
}
.input-wrap > i{
    color: #aaaaaa;
    font-size: 14px;
    flex-shrink: 0;
}
.input-wrap input{
    flex: 1;
    border: none;
    outline: none;
    font-size: 14px;
    color: var(--charcoal);
    background-color: transparent;
    font-family: inherit;
    min-width: 0;
}

.input-wrap input::placeholder{
    color: #aaaaaa;
}

/* INPUT ACTIONS */

.input-toggle-btn{
    background: none;
    border: none;
    cursor: pointer;
    color: #aaaaaa;
    display: flex;
    align-items: center;
    padding: 0;
    flex-shrink: 0;
    font-size: 14px;
    transition: color 0.2s;
}
.input-toggle-btn:hover{
    color: var(--spice);
}
.input-check-icon{
    color: #2d6a4f;
    font-size: 15px;
    flex-shrink: 0;
}

/* FORGOT PASSWORD */

.auth-forgot{
    text-align: right;
    margin-top: -4px;
}

.auth-forgot a{
    font-size: 13px;
    color: var(--spice);
    transition: opacity 0.2s;
}
.auth-forgot a:hover{
    opacity: 0.75;
}

/* SUBMIT BUTTON */

.auth-submit-btn{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    background-color: var(--spice);
    color: var(--white);
    padding: 13px;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 500;
    border: none;
    font-family: inherit;
    margin-top: 4px;
    transition: opacity 0.2s;
}
.auth-submit-btn:hover{
    opacity: 0.9;
}
.auth-submit-btn:disabled{
    opacity: 0.65;
    cursor: not-allowed;
}

/* OPTIONAL LABEL */

.optional{
    font-size: 400;
    color: #aaaaaa;
    font-size: 12px;
}

.input-wrap--file{
    cursor: pointer;
}
.input-wrap--file input{
    font-size: 13px;
    color: var(--muted);
    cursor: pointer;
}
.file-selected{
    font-size: 12px;
    color: #2d6a4f;
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 4px;
}
.auth-switch{
    text-align: center;
    font-size: 14px;
    color: var(--muted);
    margin-top: 20px;
}
.auth-switch a{
    color: var(--spice);
    font-weight: 500;
    transition: opacity 0.2s;
}
.auth-switch a:hover{
    opacity: 0.75;
}

.auth-divider{
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 4px 0;
}
.auth-divider span{
    font-size: 12px;
    color: #aaaaaa;
    white-space: nowrap;
}

.auth-divider::before,
.auth-divider::after{
    content: '';
    flex: 1;
    height: 1px;
    background-color: var(--groundnut);
}

@media (min-width: 690px){
    .auth-card{
        padding: 40px 36px;
    }
    .auth-title{
        font-size: 22px;
    }
}

=== FILE: \src\pages\styles\CreateRecipePage.css ===

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   CREATE RECIPE PAGE â€” mobile first
   All base styles are for small screens.
   @media (min-width: 600px) handles wider layouts.
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-page {
  min-height: calc(100vh - 60px);
  background-color: var(--cream);
  padding: 24px 16px 72px;
}

.crp-container {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* â”€â”€ GATE (login prompt / success) â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-gate {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
  padding: 40px 24px;
}

.crp-gate__icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: rgba(199, 91, 42, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: var(--spice);
  margin-bottom: 4px;
}

.crp-gate__icon--success {
  background-color: rgba(45, 106, 79, 0.1);
  color: #2d6a4f;
}

.crp-gate__title {
  font-size: 18px;
  font-weight: 600;
  color: var(--charcoal);
}

.crp-gate__sub {
  font-size: 14px;
  color: var(--muted);
}

.crp-gate--success .crp-gate__title {
  color: #2d6a4f;
}

.crp-gate__btn {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  background-color: var(--spice);
  color: var(--white);
  padding: 12px 28px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  transition: opacity 0.2s;
}

.crp-gate__btn:hover {
  opacity: 0.88;
}

/* â”€â”€ PAGE HEADER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.crp-header__icon {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background-color: rgba(199, 91, 42, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: var(--spice);
  flex-shrink: 0;
}

.crp-header__title {
  font-size: 18px;
  font-weight: 600;
  color: var(--charcoal);
  margin-bottom: 2px;
}

.crp-header__subtitle {
  font-size: 12px;
  color: var(--muted);
}

/* â”€â”€ PROGRESS BAR â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-progress {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  background-color: var(--white);
  border: 1px solid var(--groundnut);
  border-radius: 14px;
  padding: 14px 10px;
}

.crp-progress__step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 1;
}

/* Only visited steps are clickable */
.crp-progress__step--visited {
  cursor: pointer;
}

.crp-progress__circle {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid var(--groundnut);
  background-color: var(--cream);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: var(--muted);
  transition: border-color 0.2s, background-color 0.2s, color 0.2s;
}

.crp-progress__step--active .crp-progress__circle {
  border-color: var(--spice);
  background-color: var(--spice);
  color: var(--white);
}

.crp-progress__step--done .crp-progress__circle {
  border-color: #2d6a4f;
  background-color: rgba(45, 106, 79, 0.1);
  color: #2d6a4f;
}

.crp-progress__step--visited:not(.crp-progress__step--active):hover .crp-progress__circle {
  border-color: var(--spice);
  opacity: 0.75;
}

.crp-progress__label {
  font-size: 10px;
  font-weight: 500;
  color: var(--muted);
  text-align: center;
  line-height: 1.3;
}

.crp-progress__step--active .crp-progress__label {
  color: var(--spice);
}

.crp-progress__step--done .crp-progress__label {
  color: #2d6a4f;
}

/* â”€â”€ ERROR BANNER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-error {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: rgba(199, 91, 42, 0.08);
  color: var(--spice);
  font-size: 13px;
  padding: 10px 14px;
  border-radius: 10px;
  line-height: 1.5;
}

.crp-error i {
  flex-shrink: 0;
}

/* â”€â”€ CARD â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-card {
  background-color: var(--white);
  border: 1px solid var(--groundnut);
  border-radius: 16px;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.crp-card__title {
  font-size: 15px;
  font-weight: 600;
  color: var(--charcoal);
}

.crp-card__hint {
  font-size: 13px;
  color: var(--muted);
  margin-top: -8px;
  line-height: 1.5;
}

/* â”€â”€ FORM FIELDS â€” same pattern as AuthPage â”€â”€ */

.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-field label {
  font-size: 13px;
  font-weight: 500;
  color: #555555;
}

.crp-req {
  color: var(--spice);
  margin-left: 2px;
}

.crp-opt {
  font-weight: 400;
  color: #aaaaaa;
  font-size: 12px;
}

/* Two-column row â€” stacks on mobile, side by side on wider screens */
.crp-row-2 {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 10px;
}


/* â”€â”€ INPUT WRAP â€” same as AuthPage â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.input-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: var(--auth-background);
  border: 1px solid var(--groundnut);
  border-radius: 10px;
  padding: 11px 14px;
  transition: border-color 0.2s;
}

.input-wrap:focus-within {
  border-color: var(--spice);
  background-color: var(--white);
}

.input-wrap > i {
  color: #aaaaaa;
  font-size: 14px;
  flex-shrink: 0;
}

.input-wrap input,
.input-wrap select {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: var(--charcoal);
  background-color: transparent;
  font-family: inherit;
  min-width: 0;
}

.input-wrap input::placeholder {
  color: #aaaaaa;
}

.input-wrap--file {
  cursor: pointer;
}

.crp-select {
  cursor: pointer;
}

.crp-file-name {
  flex: 1;
  font-size: 14px;
  color: var(--muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* â”€â”€ TEXTAREA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-textarea {
  width: 100%;
  border: 1px solid var(--groundnut);
  border-radius: 10px;
  padding: 11px 14px;
  font-size: 14px;
  font-family: inherit;
  color: var(--charcoal);
  background-color: var(--auth-background);
  resize: vertical;
  outline: none;
  transition: border-color 0.2s;
  line-height: 1.6;
}

.crp-textarea:focus {
  border-color: var(--spice);
  background-color: var(--white);
}

.crp-textarea::placeholder {
  color: #aaaaaa;
}

/* â”€â”€ STACK (ingredient / instruction rows) â”€ */

.crp-stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* â”€â”€ NUMBER / STEP BADGE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-badge {
  font-size: 11px;
  font-weight: 600;
  color: var(--spice);
  background-color: rgba(199, 91, 42, 0.08);
  border-radius: 20px;
  padding: 3px 10px;
  flex-shrink: 0;
}

/* â”€â”€ INGREDIENT ROW â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-ing-row {
  background-color: var(--cream);
  border: 1px solid var(--groundnut);
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.crp-ing-row__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Position relative so the dropdown can be absolute below the input */
.crp-search-wrap {
  position: relative;
}

/* Green check icon shown inside input-wrap when an ingredient is selected */
.crp-check-icon {
  color: #2d6a4f;
  font-size: 14px;
  flex-shrink: 0;
}

/* Dropdown list */
.crp-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background-color: var(--white);
  border: 1px solid var(--groundnut);
  border-radius: 10px;
  max-height: 200px;
  overflow-y: auto;
  z-index: 100;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
}

.crp-dropdown__item {
  padding: 10px 14px;
  font-size: 14px;
  color: var(--charcoal);
  cursor: pointer;
  transition: background-color 0.15s;
}

.crp-dropdown__item:hover {
  background-color: var(--cream);
}

.crp-dropdown__item--active {
  background-color: rgba(199, 91, 42, 0.06);
  color: var(--spice);
  font-weight: 500;
}

.crp-dropdown__empty {
  padding: 12px 14px;
  font-size: 13px;
  color: var(--muted);
}

/* â”€â”€ INSTRUCTION ROW â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-ins-row {
  background-color: var(--cream);
  border: 1px solid var(--groundnut);
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.crp-ins-row__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* â”€â”€ ADD / REMOVE BUTTONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-add-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 500;
  color: var(--spice);
  background-color: rgba(199, 91, 42, 0.07);
  border: 1px dashed rgba(199, 91, 42, 0.35);
  border-radius: 10px;
  padding: 10px 16px;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
  align-self: flex-start;
  font-family: inherit;
}

.crp-add-btn:hover {
  background-color: rgba(199, 91, 42, 0.12);
  border-color: var(--spice);
}

.crp-remove-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid var(--groundnut);
  background-color: var(--white);
  color: #aaaaaa;
  font-size: 12px;
  cursor: pointer;
  flex-shrink: 0;
  transition: color 0.2s, border-color 0.2s;
  font-family: inherit;
}

.crp-remove-btn:hover {
  color: var(--spice);
  border-color: var(--spice);
}

.crp-clear-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid #dddddd;
  background: none;
  color: #aaaaaa;
  font-size: 11px;
  cursor: pointer;
  flex-shrink: 0;
  font-family: inherit;
  transition: color 0.2s;
}

.crp-clear-btn:hover {
  color: var(--spice);
}

/* â”€â”€ MEDIA UPLOAD â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-upload-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px dashed var(--groundnut);
  border-radius: 12px;
  padding: 32px 20px;
  cursor: pointer;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
  transition: border-color 0.2s, background-color 0.2s;
}

.crp-upload-zone:hover {
  border-color: var(--spice);
  background-color: rgba(199, 91, 42, 0.02);
}

.crp-upload-zone i {
  font-size: 26px;
  color: var(--spice);
  opacity: 0.55;
}

.crp-upload-zone__hint {
  font-size: 12px;
  color: #bbbbbb;
}

.crp-img-preview {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--groundnut);
}

.crp-img-preview img {
  width: 100%;
  max-height: 220px;
  object-fit: cover;
  display: block;
}

.crp-img-remove {
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  background-color: rgba(0, 0, 0, 0.55);
  color: #ffffff;
  border: none;
  border-radius: 20px;
  padding: 5px 12px;
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.2s;
}

.crp-img-remove:hover {
  background-color: rgba(0, 0, 0, 0.75);
}

/* â”€â”€ REVIEW SECTIONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-review-section {
  border: 1px solid var(--groundnut);
  border-radius: 12px;
  overflow: hidden;
}

.crp-review-section__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 11px 14px;
  background-color: var(--cream);
  border-bottom: 1px solid var(--groundnut);
}

.crp-review-section__header h3 {
  font-size: 13px;
  font-weight: 600;
  color: var(--charcoal);
}

.crp-review-section__body {
  padding: 4px 0;
}

.crp-edit-btn {
  font-size: 12px;
  font-weight: 500;
  color: var(--spice);
  background: none;
  border: 1px solid rgba(199, 91, 42, 0.3);
  border-radius: 20px;
  padding: 4px 12px;
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.2s, border-color 0.2s;
}

.crp-edit-btn:hover {
  background-color: rgba(199, 91, 42, 0.06);
  border-color: var(--spice);
}

/* Basic info review grid â€” stacked on mobile */
.crp-review-grid {
  display: flex;
  flex-direction: column;
}

.crp-review-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--groundnut);
}

.crp-review-item:last-child {
  border-bottom: none;
}

.crp-review-item__label {
  font-size: 11px;
  font-weight: 500;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.crp-review-item__value {
  font-size: 14px;
  color: var(--charcoal);
}

/* Ingredient review rows */
.crp-review-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid var(--groundnut);
  font-size: 14px;
}

.crp-review-row:last-child {
  border-bottom: none;
}

.crp-review-row__name {
  font-weight: 500;
  color: var(--charcoal);
  flex: 1;
  min-width: 0;
}

.crp-review-row__qty {
  font-size: 13px;
  color: var(--muted);
  flex-shrink: 0;
}

.crp-review-row__note {
  font-size: 12px;
  color: #aaaaaa;
  font-style: italic;
  width: 100%;
}

/* Instruction review rows */
.crp-review-ins {
  padding: 12px 14px;
  border-bottom: 1px solid var(--groundnut);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.crp-review-ins:last-child {
  border-bottom: none;
}

.crp-review-ins__text {
  font-size: 14px;
  color: var(--charcoal);
  line-height: 1.6;
}

.crp-review-ins__time {
  font-size: 12px;
  color: var(--muted);
}

/* Media review */
.crp-review-img {
  width: 100%;
  max-height: 180px;
  object-fit: cover;
  display: block;
}

.crp-review-empty {
  font-size: 13px;
  color: var(--muted);
  padding: 10px 14px;
  font-style: italic;
}

.crp-review-file {
  font-size: 13px;
  color: var(--charcoal);
  padding: 10px 14px;
}

/* â”€â”€ NAVIGATION BUTTONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

.crp-nav {
  display: flex;
  align-items: center;
  gap: 10px;
}

.crp-nav__spacer {
  flex: 1;
}

.crp-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s;
}

.crp-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.crp-btn--primary {
  background-color: var(--spice);
  color: var(--white);
}

.crp-btn--primary:hover:not(:disabled) {
  opacity: 0.88;
}

.crp-btn--secondary {
  background-color: var(--white);
  color: var(--charcoal);
  border: 1px solid var(--groundnut);
}

.crp-btn--secondary:hover:not(:disabled) {
  border-color: #cccccc;
  background-color: var(--cream);
}

/* â”€â”€ WIDER SCREENS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

@media (min-width: 600px) {
  .crp-page {
    padding: 36px 24px 80px;
  }

  .crp-card {
    padding: 28px 24px;
    gap: 20px;
  }

  .crp-header__title {
    font-size: 20px;
  }

  .crp-progress {
    padding: 16px 20px;
  }

  .crp-progress__circle {
    width: 36px;
    height: 36px;
    font-size: 14px;
  }

  .crp-progress__label {
    font-size: 11px;
  }

  /* On wider screens, review grid goes to 2 columns */
  .crp-review-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }

  .crp-review-item {
    border-right: 1px solid var(--groundnut);
  }

  .crp-review-item:nth-child(even) {
    border-right: none;
  }

  .crp-row-2{
    grid-template-columns: repeat(2, 1fr);
  }
  .crp-review-item:nth-last-child(-n+2) {
    border-bottom: none;
  }
}

=== FILE: \src\pages\styles\HomePage.css ===

.home-page{
  padding-bottom: 60px;
}

/* HERO SECTION */
.hero{
  position: relative;
  width: 100%;
  height: 370px;
  overflow: hidden;
}
.hero-image{
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  
}

.hero-overlay{
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0,0,0,0.2) 0%,
    rgba(0,0,0,0.7) 100%
  );
}
.hero-content{
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 0 20px 32px;
}

.hero-sub{
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.hero-title{
  font-size: 28px;
  font-weight: 500;
  color: var(--white);
  line-height: 1.3;
  margin-bottom: 10px;
}
.hero-description{
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  margin-bottom: 20px;
  max-width: 480px;
}

.hero-btn{
  display: inline-block;
  background-color: var(--spice);
  color: var(--white);
  font-size: 14px;
  font-weight: 500;
  padding: 11px 24px;
  border-radius: var(--radius-full);
  border: none;
  font-family: inherit;
  transition: opacity 0.2s;
}

.hero-btn:hover{
  opacity: 0.9;
}

/* CHIPS */

.chips-wrapper{
  padding: 16px 16px 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.chips-wrapper::-webkit-scrollbar{
  display: none;
}

.chips{
  display: flex;
  gap: 8px;
  width: max-content;
}
.chip{
  padding: 8px 18px;
  border-radius: var(--radius-full);
  font-size: 13px;
  background-color: var(--groundnut);
  color: var(--charcoal);
  white-space: nowrap;
  min-height: 44px;
  border: none;
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.2s, color 0.2s;
}
.chip:hover{
  background-color: var(--palmoil);
  color: var(--white);
}
.chip.active{
  background-color: var(--spice);
  color: var(--white);
}

/* SECTIONS */

.home-section{
  padding: 24px 16px 0;
}

.section-header{
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.section-header h2{
  font-size: 16px;
  font-weight: 500;
  color: var(--charcoal);
}
.section-header a{
  font-size: 13px;
  color: var(--spice);
}

.section-title{
  font-size: 16px;
  font-weight: 500;
  color: var(--charcoal);
  margin-bottom: 14px;
}

/* SCROLL CARDS ROW */

.scroll-cards{
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: 4px;
}
.scroll-cards::-webkit-scrollbar{
  display: none;
}

.recipe-card{
  background-color: var(--white);
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--groundnut);
  cursor: pointer;
  transition: transform 0.2s;
}
.recipe-card:hover{
  transform: translateY(-3px);
}
.recipe-card.scroll-card{
  min-width: 100px;
  flex-shrink: 0;
}
.card-image{
  height: 90px;
  overflow: hidden;
  background-color: var(--groundnut);
}
.card-image img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}
.recipe-card:hover .card-image img{
  transform: scale(1.05);
}
.card-body{
  padding: 10px 12px 12px;
}
.card-body h3{
  font-size: 14px;
  font-weight: 500;
  color: var(--charcoal);
  margin-bottom: 4px;
}
.card-meta{
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}
.card-rating{
  font-size: 12px;
  color: var(--palmoil);
  font-weight: 500;
}
.card-time{
  font-size: 12px;
  color: var(--muted);
}

.card-tag{
  display: inline-block;
  font-size: 11px;
  padding: 3px 12px;
  border-radius: var(--radius-full);
}
.card-tag.orange{
  background-color: rgba(232, 144, 58, 0.15);
  color: var(--spice);
}
.card-tag.green{
  background-color: rgba(45, 106, 79, 0.12);
  color: var(--forest);
}

/* TRENDING */
.trending-list{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.trending-item{
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: var(--white);
  border: 1px solid var(--groundnut);
  border-radius: 12px;
  padding: 12px;
  cursor: pointer;
  transition: transform 0.2s;
}

.trending-item:hover{
  transform: translateY(-2px);
}
.trending-image{
  width: 54px;
  height: 54px;
  background-color: var(--groundnut);
  border-radius: var(--radius-sm);
  overflow: hidden;
  flex-shrink: 0;
}
.trending-image img{
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.trending-body{
  flex: 1;
  min-width: 0;
}
.trending-body h3{
  font-size: 14px;
  font-weight: 500;
  color: var(--charcoal);
  margin-bottom: 3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.trending-body p{
  font-size: 12px;
  color: var(--muted);
}
.trending-right{
  display: flex;
  align-items: flex-end;
  flex-direction: column;
  gap: 4px;
  flex-shrink: 0;
}
.trending-rating{
  font-size: 12px;
  color: var(--palmoil);
  font-weight: 500;
}
.trending-likes{
  font-size: 11px;
  color: var(--spice);
  display: flex;
  align-items: center;
  gap: 4px;
}
.recipes-grid{
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

/* TABLET */
@media (min-width: 690px){

  .hero{
    height: 500px;
  }
  .hero-title{
    font-size: 36px;
  }
  .hero-content{
    padding: 0 32px 40px;
  }
  .chips-wrapper{
    padding: 20px 32px 0;
  }
  .home-section{
    padding: 28px 32px 0;
  }
  .card-image{
    height: 140px;
  }
  .recipe-card.scroll-card{
    min-width: 200px;
  }
  .recipes-grid{
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
}

@media (min-width: 1000px){
  .hero{
    height: 550px;
  }
  .home-page{
    max-width: 1000px;
    margin: auto;
  }
  .hero-title{
    font-size: 44px;
  }
  .hero-content{
    padding: 0 48px 48px;
    max-width: 1000px;
  }
  .chips-wrapper{
    padding: 24px 48px 0;
    overflow-x: visible;
  }
  .chips{
    width: auto;
    flex-wrap: wrap;
  }
  .card-image{
    height: 150px;
  }
  .recipe-card.scroll-card{
    min-width: 220px;
  }
  .recipes-grid{
    grid-template-columns: repeat(5, 1fr);
    gap: 20px;
  }
}





=== FILE: \src\pages\styles\RecipeDetailPage.css ===

/* ================================
   DETAIL PAGE
================================ */
.detail-page {
  padding-bottom: 60px;
}

.detail-loading,
.detail-error {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  font-size: 14px;
  color: #888888;
}

.detail-error {
  color: #C75B2A;
}

/* ================================
   HERO
================================ */
.detail-hero {
  position: relative;
  width: 100%;
  height: 260px;
  overflow: hidden;
  background-color: #F2E8D5;
}

.detail-hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.detail-hero-actions {
  position: absolute;
  top: 14px;
  right: 14px;
  display: flex;
  gap: 8px;
}

.hero-action-btn {
  width: 38px;
  height: 38px;
  background-color: rgba(255, 255, 255, 0.92);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #C75B2A;
  font-size: 15px;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}

.hero-action-btn:hover {
  background-color: #ffffff;
}

/* ================================
   VIDEO
================================ */
.detail-video {
  margin: 12px 16px 0;
  border-radius: 12px;
  overflow: hidden;
  background-color: #1C1C1C;
}

.detail-video video {
  width: 100%;
  display: block;
  max-height: 220px;
  object-fit: cover;
}

.video-label {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.video-label i {
  color: #C75B2A;
}

/* ================================
   HEADER
================================ */
.detail-header {
  padding: 16px 16px 0;
}

.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.tag {
  display: inline-block;
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 999px;
}

.tag.orange {
  background-color: rgba(232, 144, 58, 0.15);
  color: #C75B2A;
}

.tag.neutral {
  background-color: #F2E8D5;
  color: #888888;
}

.detail-title {
  font-size: 22px;
  font-weight: 500;
  color: #1C1C1C;
  line-height: 1.3;
  margin-bottom: 8px;
}

.detail-description {
  font-size: 14px;
  color: #555555;
  line-height: 1.6;
  margin-bottom: 14px;
}

/* ================================
   LIKE AND SAVE ACTIONS
================================ */
.detail-actions {
  display: flex;
  gap: 10px;
  margin-bottom: 14px;
}

.like-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: #ffffff;
  color: #C75B2A;
  border: 1.5px solid #C75B2A;
  padding: 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.2s, color 0.2s;
}

.like-btn:hover {
  background-color: rgba(199, 91, 42, 0.05);
}

.like-btn.liked {
  background-color: #C75B2A;
  color: #ffffff;
}

.like-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.save-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: #ffffff;
  color: #C75B2A;
  border: 1.5px solid #C75B2A;
  padding: 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
  transition: background-color 0.2s;
}

.save-btn:hover {
  background-color: rgba(199, 91, 42, 0.05);
}
.save-btn.saved{
  background-color: var(--spice);
  color: var(--white);
  border-color: var(--spice);
}
.save-btn.saved:hover{
  opacity: 0.9;
}
.save-btn:disabled{
  opacity: 0.5;
  cursor: not-allowed;
}
/* ================================
   STATS BAR
================================ */
.stats-bar {
  display: flex;
  background-color: #ffffff;
  border: 1px solid #F2E8D5;
  border-radius: 12px;
  overflow: hidden;
}

.stat {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  border-right: 1px solid #F2E8D5;
}

.stat:last-child {
  border-right: none;
}

.stat-value {
  font-size: 14px;
  font-weight: 500;
  color: #1C1C1C;
  margin-bottom: 3px;
}

.stat-value.rating {
  color: #C75B2A;
}

.stat-label {
  font-size: 10px;
  color: #888888;
}

/* ================================
   CONTRIBUTOR
================================ */
.contributor {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 16px 0;
}

.contributor-avatar {
  width: 44px;
  height: 44px;
  background-color: #C75B2A;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  flex-shrink: 0;
}
.contributor-avatar img{
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.contributor-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.contributor-name {
  font-size: 14px;
  font-weight: 500;
  color: #1C1C1C;
}

.contributor-date {
  font-size: 12px;
  color: #888888;
}

/* ================================
   DETAIL DIVIDER
================================ */
.detail-divider {
  border: none;
  border-top: 1px solid #F2E8D5;
  margin: 16px 16px 0;
}

/* ================================
   DETAIL SECTIONS
================================ */
.detail-section {
  padding: 16px 16px 0;
}

.detail-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.detail-section-header h2,
.detail-section-title {
  font-size: 17px;
  font-weight: 500;
  color: #1C1C1C;
  margin-bottom: 14px;
}

/* ================================
   SERVINGS ADJUSTER
================================ */
.servings-adjuster {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: #ffffff;
  border: 1px solid #F2E8D5;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 500;
  color: #1C1C1C;
}

.servings-btn {
  font-size: 18px;
  color: #C75B2A;
  font-weight: 500;
  background: none;
  border: none;
  cursor: pointer;
  line-height: 1;
  transition: opacity 0.2s;
  font-family: inherit;
}

.servings-btn:hover {
  opacity: 0.7;
}

/* ================================
   INGREDIENTS
================================ */
.ingredients-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ingredient-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background-color: #ffffff;
  border: 1px solid #F2E8D5;
  border-radius: 10px;
  padding: 11px 14px;
}

.ingredient-bullet {
  color: #C75B2A;
  font-size: 7px;
  flex-shrink: 0;
}

.ingredient-name {
  flex: 1;
  font-size: 14px;
  color: #1C1C1C;
}

.ingredient-notes {
  font-size: 12px;
  color: #888888;
}

.ingredient-qty {
  font-size: 14px;
  font-weight: 500;
  color: #C75B2A;
  white-space: nowrap;
  margin-left: 8px;
}

/* ================================
   INSTRUCTIONS
================================ */
.instructions-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.instruction-step {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}

.step-number {
  width: 32px;
  height: 32px;
  background-color: #C75B2A;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 500;
  color: #ffffff;
  flex-shrink: 0;
  margin-top: 2px;
}

.step-content {
  flex: 1;
  background-color: #ffffff;
  border: 1px solid #F2E8D5;
  border-radius: 12px;
  padding: 12px 14px;
}

.step-content p {
  font-size: 14px;
  color: #1C1C1C;
  line-height: 1.6;
  margin-bottom: 8px;
}

.step-time {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #888888;
}

.step-time i {
  color: #C75B2A;
}

/* ================================
   NUTRITION
================================ */
.nutrition-badge {
  display: flex;
  align-items: center;
  gap: 5px;
  background-color: rgba(45, 106, 79, 0.1);
  color: #2D6A4F;
  font-size: 12px;
  font-weight: 500;
  padding: 5px 12px;
  border-radius: 999px;
}

.nutrition-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.nutrition-card {
  background-color: #ffffff;
  border: 1px solid #F2E8D5;
  border-radius: 12px;
  padding: 14px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
}

.nutrition-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  margin-bottom: 4px;
}

.nutrition-icon.calories { background-color: rgba(199, 91, 42, 0.1); color: #C75B2A; }
.nutrition-icon.protein  { background-color: rgba(45, 106, 79, 0.1); color: #2D6A4F; }
.nutrition-icon.carbs    { background-color: rgba(232, 144, 58, 0.15); color: #E8903A; }
.nutrition-icon.fats     { background-color: rgba(74, 127, 212, 0.12); color: #4a7fd4; }
.nutrition-icon.fiber    { background-color: rgba(45, 106, 79, 0.1); color: #2D6A4F; }
.nutrition-icon.sodium   { background-color: rgba(136, 136, 136, 0.12); color: #888888; }

.nutrition-value {
  font-size: 20px;
  font-weight: 500;
}

.nutrition-value.calories { color: #C75B2A; }
.nutrition-value.protein  { color: #2D6A4F; }
.nutrition-value.carbs    { color: #E8903A; }
.nutrition-value.fats     { color: #4a7fd4; }
.nutrition-value.fiber    { color: #2D6A4F; }
.nutrition-value.sodium   { color: #888888; }

.nutrition-label {
  font-size: 12px;
  color: #1C1C1C;
  font-weight: 500;
}

.nutrition-unit {
  font-size: 10px;
  color: #aaaaaa;
}

/* ================================
   RATINGS
================================ */
.ratings-count,
.comments-count {
  font-size: 13px;
  color: #888888;
}

.ratings-summary {
  display: flex;
  gap: 20px;
  align-items: center;
  background-color: #ffffff;
  border: 1px solid #F2E8D5;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
}

.ratings-score {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.score-number {
  font-size: 44px;
  font-weight: 500;
  color: #C75B2A;
  line-height: 1;
}

.score-stars {
  display: flex;
  gap: 3px;
  color: #E8903A;
  font-size: 14px;
}

.score-label {
  font-size: 11px;
  color: #888888;
}

.ratings-bars {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.rating-bar-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.bar-label {
  font-size: 12px;
  color: #888888;
  width: 10px;
  flex-shrink: 0;
  text-align: right;
}

.bar-track {
  flex: 1;
  height: 6px;
  background-color: #F2E8D5;
  border-radius: 999px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  background-color: #E8903A;
  border-radius: 999px;
  transition: width 0.4s ease;
}

.bar-percent {
  font-size: 11px;
  color: #888888;
  width: 28px;
  flex-shrink: 0;
  text-align: right;
}

.rate-box {
  background-color: #ffffff;
  border: 1px solid #F2E8D5;
  border-radius: 12px;
  padding: 14px 16px;
}

.rate-box-title {
  font-size: 13px;
  color: #888888;
  margin-bottom: 10px;
}

.star-rating {
  display: flex;
  gap: 8px;
}

.star-rating .star {
  font-size: 28px;
  color: #F2E8D5;
  cursor: pointer;
  transition: color 0.15s, transform 0.15s;
}

.star-rating .star:hover {
  transform: scale(1.15);
}

.star-rating .fa-solid {
  color: #E8903A;
}

/* ================================
   COMMENTS
================================ */
.comment-input-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.comment-input-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  background-color: #ffffff;
  border: 1px solid #F2E8D5;
  border-radius: 999px;
  padding: 10px 14px;
  gap: 8px;
  transition: border-color 0.2s;
}

.comment-input-wrap:focus-within {
  border-color: #C75B2A;
}

.comment-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 14px;
  color: #1C1C1C;
  background: transparent;
  font-family: inherit;
}

.comment-input::placeholder {
  color: #aaaaaa;
}

.comment-input:disabled {
  cursor: pointer;
}

.comment-send {
  color: #C75B2A;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 15px;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  transition: opacity 0.2s, transform 0.2s;
}

.comment-send:hover {
  opacity: 0.75;
  transform: translateX(2px);
}

.comment-send:disabled {
  opacity: 0.3;
  cursor: not-allowed;
  transform: none;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.no-comments {
  text-align: center;
  font-size: 14px;
  color: #aaaaaa;
  padding: 24px 0;
}

.comment {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.comment-avatar {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 500;
  color: #ffffff;
  background-color: #C75B2A;
  
  flex-shrink: 0;
}
.comment-avatar img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  border-radius: 50%;
}

.comment-body {
  flex: 1;
  background-color: #ffffff;
  border: 1px solid #F2E8D5;
  border-radius: 12px;
  padding: 10px 12px;
}

.comment-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 5px;
}

.comment-name {
  font-size: 13px;
  font-weight: 500;
  color: #1C1C1C;
}

.comment-time {
  font-size: 11px;
  color: #aaaaaa;
}

.comment-text {
  font-size: 13px;
  color: #555555;
  line-height: 1.5;
  margin-bottom: 8px;
}

.comment-reply-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #888888;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font-family: inherit;
  transition: color 0.2s;
}

.comment-reply-btn:hover {
  color: #C75B2A;
}

/* Reply input */
.reply-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}

.reply-input {
  flex: 1;
  border: 1px solid #F2E8D5;
  border-radius: 999px;
  padding: 8px 14px;
  font-size: 13px;
  outline: none;
  font-family: inherit;
  background-color: #FDF6EC;
  transition: border-color 0.2s;
}

.reply-input:focus {
  border-color: #C75B2A;
}

.reply-send-btn {
  color: #C75B2A;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  transition: opacity 0.2s;
}

.reply-send-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.reply-cancel-btn {
  font-size: 12px;
  color: #888888;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  transition: color 0.2s;
}

.reply-cancel-btn:hover {
  color: #C75B2A;
}

/* Nested replies */
.replies-list {
  margin-top: 10px;
  padding-left: 12px;
  border-left: 2px solid #F2E8D5;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.comment.reply .comment-avatar {
  width: 20px;
  height: 20px;
  font-size: 11px;
}

/* Base skeleton animation */
.skeleton {
    background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite;
    border-radius: 8px;
}

@keyframes shimmer {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}

/* Skeleton shapes */
.detail-hero-skeleton {
    width: 100%;
    height: 280px;
    border-radius: 0;
}
.skeleton-tag {
    height: 24px;
    width: 80px;
    border-radius: 20px;
}
.skeleton-title {
    height: 32px;
    width: 100%;
    margin-bottom: 8px;
}
.skeleton-text {
    height: 16px;
    width: 100%;
    margin-bottom: 6px;
}
.skeleton-btn {
    height: 38px;
    width: 100px;
    border-radius: 20px;
}
.skeleton-stat-value {
    height: 20px;
    width: 40px;
}
.skeleton-stat-label {
    height: 14px;
    width: 40px;
}
.skeleton-avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    flex-shrink: 0;
}
.skeleton-section-title {
    height: 24px;
    width: 160px;
    margin-bottom: 16px;
}
.skeleton-ingredient {
    height: 18px;
    width: 100%;
    margin-bottom: 12px;
}
.skeleton-step-number {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    flex-shrink: 0;
}

/* ================================
   TABLET
================================ */
@media (min-width: 768px) {

  .detail-hero { height: 360px; }
  .detail-header { padding: 20px 32px 0; }
  .detail-title { font-size: 28px; }
  .contributor { padding: 20px 32px 0; }
  .detail-section { padding: 20px 32px 0; }
  .detail-divider { margin: 20px 32px 0; }
  .detail-video { margin: 16px 32px 0; }

  .nutrition-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .ingredients-list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }

}

/* ================================
   DESKTOP
================================ */
@media (min-width: 1024px) {

  .detail-hero { height: 460px; }
  .detail-header { padding: 24px 48px 0; }
  .detail-title { font-size: 34px; }
  .contributor { padding: 24px 48px 0; }
  .detail-section { padding: 24px 48px 0; }
  .detail-divider { margin: 24px 48px 0; }
  .detail-video { margin: 20px 48px 0; }

  .nutrition-grid {
    grid-template-columns: repeat(6, 1fr);
  }

  .ingredients-list {
    grid-template-columns: repeat(3, 1fr);
  }

  .detail-page {
    max-width: 1000px;
    margin: 0 auto;
  }

}

=== FILE: \src\pages\styles\RecipesPage.css ===


   /* RECIPES PAGE */
 
.recipes-page {
  padding: 20px 16px 60px;
}

.recipes-page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.recipes-page-title {
  font-size: 20px;
  font-weight: 500;
  color: #1C1C1C;
}

.recipes-page-count {
  font-size: 13px;
  color: #888888;
}

.recipes-loading,
.recipes-error,
.recipes-empty {
  text-align: center;
  padding: 48px 16px;
  color: #888888;
  font-size: 14px;
}

.recipes-error {
  color: #C75B2A;
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.grid{
  background-color: grey;
}

.recipes-loading-more{
  text-align: center;
  font-size: 13px;
  color: var(--muted);
  padding: 20px 0;
}

.skeleton{
  background: #f0f0f0;
  border-radius: 12px;
  overflow: hidden;
  cursor: default;
  pointer-events: none;
}

.skeleton-shimmer{
  background-color: linear-gradient(
    80deg,
    #f0f0f0 0%,
    #e0e0e0 50%,
    #f0f0f0 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1s infinites;
}

@keyframes shimmer{
  0%{
    background-position: -200% 0;
  }
  100%{
    background-position: 200% 0;
  }
}

.card-image.skeleton-shimmer{
  width: 100%;
  height: 100px;
  background-color: #e0e0e0;
}
.skeleton-text{
  display: inline-block;
  height: 20px;
  background-color: #d2d1d1;
  border-radius: 4px;
  margin: 8px 0;
}
.card-body h3.skeleton-text{
  width: 80%;
  height: 20px;
}
.card-tag.skeleton-text{
  display: inline-block;
  height: 20px;
  border-radius: 20px;
}

.no-image-placeholder {
    width: 100%;
    height: 100%;
    min-height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #f0f0f0;
    color: #999;
    font-size: 20px;
}
/* ================================
   TABLET
================================ */
@media (min-width: 768px) {

  .recipes-page {
    padding: 24px 32px 60px;
  }

  .recipes-page-title {
    font-size: 22px;
  }

  .recipes-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

}

/* ================================
   DESKTOP
================================ */
@media (min-width: 1024px) {

  .recipes-page {
    padding: 32px 48px 60px;
    max-width: 1200px;
    margin: 0 auto;
  }

  .recipes-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
  }

}

=== FILE: \src\pages\styles\SearchResultsPage.css ===

.search-results-page{
    padding: 20px 16px 60px;
}
.search-results-title{
    font-size: 18px;
    font-weight: 500;
    color: var(--charcoal);
    margin-bottom: 4px;
}

.search-results-title span{
    color: var(--spice);
}
.search-results-count{
    font-size: 13px;
    color: var(--muted);
}


.search-state{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 16px;
    text-align: center;
    color: var(--muted);
    gap: 10px;
}

.search-state--error{
    color: var(--spice)
}
.search-empty-icon{
    font-size: 36px;
    color: var(--groundnut);
    margin-bottom: 8px;
}
.search-empty-sub{
    font-size: 13px;
    color: #aaaaaa;
}

.search-results-grid{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
}

=== FILE: \src\pages\CreateRecipePage.jsx ===

import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCategories, getIngredients, getUnits, createRecipe } from '../services/recipeService'
import './styles/CreateRecipePage.css'

// Steps for the progress bar

const STEPS = [
  { id: 1, label: 'Basic Info'   },
  { id: 2, label: 'Ingredients' },
  { id: 3, label: 'Instructions'},
  { id: 4, label: 'Media'       },
  { id: 5, label: 'Review'      },
]

const REGIONS = [
  'Centre', 'Littoral', 'Northwest', 'Southwest', 'Adamawa',
  'East', 'Far-North', 'North', 'West', 'South',
]



const newIngredientRow = () => ({
  rowId: crypto.randomUUID(),
  ingredientId: '',
  ingredientName: '',
  quantity: '',
  unitId: '',
  notes: '',
})

const newInstructionRow = () => ({
  rowId: crypto.randomUUID(),
  actualInstruction: '',
  estimatedMinutes: '',
})


export default function CreateRecipePage({ currentUser }) {
  const navigate = useNavigate()

  // Current step
  const [currentStep, setCurrentStep] = useState(1)
  const [highestStep, setHighestStep] = useState(1)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  // â”€â”€ Data from backend â”€â”€
  const [categories, setCategories] = useState([])
  const [allIngredients, setAllIngredients] = useState([])
  const [units, setUnits] = useState([])

  // Step 1
  const [basicInfo, setBasicInfo] = useState({
    name: '',
    description: '',
    categoryId: '',
    regionOfOrigin: '',
    prepTimeMinutes: '',
    cookTimeMinutes: '',
    servings: '',
  })

  // Step 2
  const [ingredients, setIngredients] = useState([newIngredientRow()])

  
  const [searchQueries, setSearchQueries] = useState({})
  const [openDropdownId, setOpenDropdownId] = useState(null)
  const dropdownRef = useRef(null)

  // Step 3
  const [instructions, setInstructions] = useState([newInstructionRow()])

  // Step 4
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [videoFile, setVideoFile] = useState(null)

  // Fetch dropdown data on mount 

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {})
    getIngredients().then(setAllIngredients).catch(() => {})
    getUnits().then(setUnits).catch(() => {})
  }, [])

  // Close ingredient dropdown clicking outside

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdownId(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Step 1 handlers 

    const handleBasicInfoChange = (e) => {
      const {name, value} = e.target
      setBasicInfo(prev => ({...prev, [name]: value}))
    }

  // Step 2 handlers

  const addIngredientRow = () =>
    setIngredients(prev => [...prev, newIngredientRow()])

  const removeIngredientRow = (rowId) =>
    setIngredients(prev => prev.filter(r => r.rowId !== rowId))

  const updateIngredientRow = (rowId, field, value) =>
    setIngredients(prev =>
      prev.map(r => r.rowId === rowId ? { ...r, [field]: value } : r)
    )

  // user Searches ingredient
  const handleIngredientSearch = (rowId, value) => {
    setSearchQueries(prev => ({ ...prev, [rowId]: value }))
    updateIngredientRow(rowId, 'ingredientId', '')
    updateIngredientRow(rowId, 'ingredientName', '')
    setOpenDropdownId(rowId)
  }

  // user clicks an option
  const selectIngredient = (rowId, ingredient) => {
    updateIngredientRow(rowId, 'ingredientId', ingredient.id)
    updateIngredientRow(rowId, 'ingredientName', ingredient.name)
    setSearchQueries(prev => ({ ...prev, [rowId]: ingredient.name }))
    setOpenDropdownId(null)
  }

  
  const getFilteredIngredients = (rowId) => {
    const query = (searchQueries[rowId] || '').toLowerCase().trim()
    if (!query) return allIngredients.slice(0, 100)
    return allIngredients
      .filter(i => i.name.toLowerCase().includes(query))
      .slice(0, 50)
  }

  // Step 3 handlers

  const addInstructionRow = () =>
    setInstructions(prev => [...prev, newInstructionRow()])

  const removeInstructionRow = (rowId) =>
    setInstructions(prev => prev.filter(r => r.rowId !== rowId))

  const updateInstructionRow = (rowId, field, value) =>
    setInstructions(prev =>
      prev.map(r => r.rowId === rowId ? { ...r, [field]: value } : r)
    )

  // Step 4 handlers 

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    const reader = new FileReader()
    reader.onload = (ev) => setImagePreview(ev.target.result)
    reader.readAsDataURL(file)
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
  }

  // Navigation

  // Jump directly to a step (used by progress circles and Edit buttons)
  const goToStep = (stepNumber) => {
    setError('')
    setCurrentStep(stepNumber)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleContinue = () => {
    if (!validateCurrentStep()) return
    const next = currentStep + 1
    setCurrentStep(next)
    if (next > highestStep) setHighestStep(next)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    setError('')
    setCurrentStep(prev => prev - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Validation

  const validateCurrentStep = () => {
    setError('')

    if (currentStep === 1) {
      if (!basicInfo.name.trim())
        return fail('Recipe name is required.')
      if (!basicInfo.categoryId)
        return fail('Please select a category.')
      if (!basicInfo.servings || Number(basicInfo.servings) < 1)
        return fail('Servings must be at least 1.')
      return true
    }

    if (currentStep === 2) {
      for (const row of ingredients) {
        if (!row.ingredientId)
          return fail('Please select an ingredient for every row.')
        if (!row.quantity || Number(row.quantity) <= 0)
          return fail('Quantity must be greater than 0 for every ingredient.')
        if (!row.unitId)
          return fail('Please select a unit for every ingredient.')
      }
      return true
    }

    if (currentStep === 3) {
      for (let i = 0; i < instructions.length; i++) {
        if (!instructions[i].actualInstruction.trim())
          return fail(`Step ${i + 1} instruction cannot be empty.`)
      }
      return true
    }

    return true
  }

  const fail = (message) => {
    setError(message)
    return false
  }

  // Submit 

  const handleSubmit = async () => {
    setError('')
    setSubmitting(true)

    try {
      const fd = new FormData()

      fd.append('Name', basicInfo.name.trim())
      fd.append('Description', basicInfo.description.trim())
      fd.append('CategoryId', basicInfo.categoryId)
      fd.append('RegionOfOrigin', basicInfo.regionOfOrigin || '')
      fd.append('PrepTimeMinutes', basicInfo.prepTimeMinutes || 0)
      fd.append('CookTimeMinutes', basicInfo.cookTimeMinutes || 0)
      fd.append('Servings', basicInfo.servings)

      if (imageFile) fd.append('ImageFile', imageFile)
      if (videoFile) fd.append('VideoFile', videoFile)

        ingredients.forEach(row => {
          fd.append('RecipeIngredient', JSON.stringify({
            ingredientId: Number(row.ingredientId),
            quantity: Number(row.quantity),
            unitId: Number(row.unitId),
            notes: row.notes || ''
          }))
        })

        instructions.forEach((row, index) => {
          fd.append('RecipeInstruction', JSON.stringify({
            stepNumber: index + 1,
            actualInstruction: row.actualInstruction.trim(),
            estimatedMinutes: row.estimatedMinutes ? Number(row.estimatedMinutes):null,
          }))
        })

      await createRecipe(fd)
      setSuccess(true)
      setTimeout(() => navigate('/recipes'), 2000)

    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }


  if (success) {
    return (
      <div className="crp-gate crp-gate--success">
        <div className="crp-gate__icon crp-gate__icon--success">
          <i className="fa-solid fa-circle-check"></i>
        </div>
        <h2 className="crp-gate__title">Recipe submitted!</h2>
        <p className="crp-gate__sub">Thank you for preserving Cameroonian heritage. Redirectingâ€¦</p>
      </div>
    )
  }


  return (
    <div className="crp-page">
      <div className="crp-container">

        
        <div className="crp-header">
          <div className="crp-header__icon">
            <i className="fa-solid fa-bowl-food"></i>
          </div>
          <div>
            <h1 className="crp-header__title">Share a Recipe</h1>
            <p className="crp-header__subtitle">Preserve a piece of Cameroonian heritage</p>
          </div>
        </div>

        
        <div className="crp-progress">
          {STEPS.map(step => {
            const isDone    = currentStep > step.id
            const isActive  = currentStep === step.id
            const isVisited = step.id <= highestStep
            return (
              <div
                key={step.id}
                className={`crp-progress__step
                  ${isActive  ? 'crp-progress__step--active'  : ''}
                  ${isDone    ? 'crp-progress__step--done'    : ''}
                  ${isVisited ? 'crp-progress__step--visited' : ''}
                `}
                onClick={() => isVisited ? goToStep(step.id) : null}
              >
                <div className="crp-progress__circle">
                  {isDone ? <i className="fa-solid fa-check"></i> : step.id}
                </div>
                <span className="crp-progress__label">{step.label}</span>
              </div>
            )
          })}
        </div>

        
        {error && (
          <div className="crp-error">
            <i className="fa-solid fa-circle-exclamation"></i>
            <span>{error}</span>
          </div>
        )}

        {/* step 1 */}
        {currentStep === 1 && (
          <div className="crp-card">
            <h2 className="crp-card__title">Basic Information</h2>

            <div className="form-field">
              <label>Recipe name <span className="crp-req">*</span></label>
              <div className="input-wrap">
                <i className="fa-solid fa-utensils"></i>
                <input
                  name="name"
                  value={basicInfo.name}
                  onChange={handleBasicInfoChange}
                  placeholder="e.g. NdolÃ©, Eru, Poulet DG"
                />
              </div>
            </div>

            <div className="form-field">
              <label>Description <span className="crp-opt">(optional)</span></label>
              <textarea
                className="crp-textarea"
                name="description"
                value={basicInfo.description}
                onChange={handleBasicInfoChange}
                placeholder="A short description of this dishâ€¦"
                rows={3}
              />
            </div>

            <div className="form-field">
              <label>Category <span className="crp-req">*</span></label>
              <div className="input-wrap">
                <i className="fa-solid fa-tag"></i>
                <select name="categoryId" value={basicInfo.categoryId}
                  onChange={handleBasicInfoChange} className="crp-select">
                  <option value="">Select category</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label>Region of origin <span className="crp-opt">(optional)</span></label>
              <div className="input-wrap">
                <i className="fa-solid fa-map-pin"></i>
                <select name="regionOfOrigin" value={basicInfo.regionOfOrigin}
                  onChange={handleBasicInfoChange} className="crp-select">
                  <option value="">Select region</option>
                  {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>

            <div className="crp-row-2">
              <div className="form-field">
                <label>Prep time (min) <span className="crp-opt">(optional)</span></label>
                <div className="input-wrap">
                  <i className="fa-regular fa-clock"></i>
                  <input type="number" name="prepTimeMinutes"
                    value={basicInfo.prepTimeMinutes}
                    onChange={handleBasicInfoChange} placeholder="15" min="0" />
                </div>
              </div>
              <div className="form-field">
                <label>Cook time (min) <span className="crp-opt">(optional)</span></label>
                <div className="input-wrap">
                  <i className="fa-solid fa-fire-burner"></i>
                  <input type="number" name="cookTimeMinutes"
                    value={basicInfo.cookTimeMinutes}
                    onChange={handleBasicInfoChange} placeholder="45" min="0" />
                </div>
              </div>
            </div>

            <div className="form-field">
              <label>Servings <span className="crp-req">*</span></label>
              <div className="input-wrap">
                <i className="fa-solid fa-users"></i>
                <input type="number" name="servings" value={basicInfo.servings}
                  onChange={handleBasicInfoChange} placeholder="4" min="1" />
              </div>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {currentStep === 2 && (
          <div className="crp-card">
            <h2 className="crp-card__title">Ingredients</h2>
            <p className="crp-card__hint">Search and select each ingredient, then fill in the quantity and unit.</p>

            <div className="crp-stack">
              {ingredients.map((row, index) => (
                <div key={row.rowId} className="crp-ing-row">

                  
                  <div className="crp-ing-row__header">
                    <span className="crp-badge">#{index + 1}</span>
                    {ingredients.length > 1 && (
                      <button className="crp-remove-btn"
                        onClick={() => removeIngredientRow(row.rowId)}
                        aria-label="Remove ingredient">
                        <i className="fa-solid fa-xmark"></i>
                      </button>
                    )}
                  </div>

                  
                  <div className="form-field crp-search-wrap"
                    ref={openDropdownId === row.rowId ? dropdownRef : null}>
                    <label>Ingredient <span className="crp-req">*</span></label>
                    <div className="input-wrap">
                      <i className="fa-solid fa-magnifying-glass"></i>
                      <input
                        value={searchQueries[row.rowId] || ''}
                        onChange={e => handleIngredientSearch(row.rowId, e.target.value)}
                        onFocus={() => setOpenDropdownId(row.rowId)}
                        placeholder="Search ingredientâ€¦"
                        autoComplete="off"
                      />
                      
                      {row.ingredientId && (
                        <i className="fa-solid fa-circle-check crp-check-icon"></i>
                      )}
                    </div>
                    {openDropdownId === row.rowId && (
                      <div className="crp-dropdown">
                        {getFilteredIngredients(row.rowId).length === 0
                          ? <p className="crp-dropdown__empty">No results found</p>
                          : getFilteredIngredients(row.rowId).map(ing => (
                            <div key={ing.id}
                              className={`crp-dropdown__item ${row.ingredientId === ing.id ? 'crp-dropdown__item--active' : ''}`}
                              onMouseDown={() => selectIngredient(row.rowId, ing)}>
                              {ing.name}
                            </div>
                          ))
                        }
                      </div>
                    )}
                  </div>

                  <div className="crp-row-2  qty-unit">
                    <div className="form-field">
                      <label>Quantity <span className="crp-req">*</span></label>
                      <div className="input-wrap">
                        <input type="number" value={row.quantity}
                          onChange={e => updateIngredientRow(row.rowId, 'quantity', e.target.value)}
                          placeholder="e.g. 2" min="0" step="any" />
                      </div>
                    </div>
                    <div className="form-field">
                      <label>Unit <span className="crp-req">*</span></label>
                      <div className="input-wrap">
                        <select value={row.unitId}
                          onChange={e => updateIngredientRow(row.rowId, 'unitId', e.target.value)}
                          className="crp-select">
                          <option value="">Unit</option>
                          {units.map(u => (
                            <option key={u.id} value={u.id}>{u.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="form-field">
                    <label>Note <span className="crp-opt">(optional)</span></label>
                    <div className="input-wrap">
                      <i className="fa-regular fa-note-sticky"></i>
                      <input value={row.notes}
                        onChange={e => updateIngredientRow(row.rowId, 'notes', e.target.value)}
                        placeholder="e.g. finely chopped, rinsed" />
                    </div>
                  </div>

                </div>
              ))}
            </div>

            <button className="crp-add-btn" onClick={addIngredientRow}>
              <i className="fa-solid fa-plus"></i> Add ingredient
            </button>
          </div>
        )}

        {/* Step 3 */}
        {currentStep === 3 && (
          <div className="crp-card">
            <h2 className="crp-card__title">Cooking Instructions</h2>
            <p className="crp-card__hint">Describe each step. Estimated time per step is optional.</p>

            <div className="crp-stack">
              {instructions.map((row, index) => (
                <div key={row.rowId} className="crp-ins-row">

                  <div className="crp-ins-row__header">
                    <span className="crp-badge">Step {index + 1}</span>
                    {instructions.length > 1 && (
                      <button className="crp-remove-btn"
                        onClick={() => removeInstructionRow(row.rowId)}
                        aria-label="Remove step">
                        <i className="fa-solid fa-xmark"></i>
                      </button>
                    )}
                  </div>

                  <div className="form-field">
                    <textarea className="crp-textarea"
                      value={row.actualInstruction}
                      onChange={e => updateInstructionRow(row.rowId, 'actualInstruction', e.target.value)}
                      placeholder={`Describe step ${index + 1}â€¦`}
                      rows={3} />
                  </div>

                  <div className="form-field">
                    <label>Estimated time <span className="crp-opt">(optional)</span></label>
                    <div className="input-wrap">
                      <i className="fa-regular fa-clock"></i>
                      <input type="number" value={row.estimatedMinutes}
                        onChange={e => updateInstructionRow(row.rowId, 'estimatedMinutes', e.target.value)}
                        placeholder="Minutes for this step" min="0" />
                    </div>
                  </div>

                </div>
              ))}
            </div>

            <button className="crp-add-btn" onClick={addInstructionRow}>
              <i className="fa-solid fa-plus"></i> Add step
            </button>
          </div>
        )}

        {/* Step 4 */}
        {currentStep === 4 && (
          <div className="crp-card">
            <h2 className="crp-card__title">Media</h2>
            <p className="crp-card__hint">A cover photo helps your recipe stand out. Both fields are optional.</p>

            <div className="form-field">
              <label>Cover photo <span className="crp-opt">(optional)</span></label>
              {imagePreview ? (
                <div className="crp-img-preview">
                  <img src={imagePreview} alt="Cover preview" />
                  <button className="crp-img-remove" onClick={removeImage}>
                    <i className="fa-solid fa-xmark"></i> Remove
                  </button>
                </div>
              ) : (
                <label className="crp-upload-zone">
                  <i className="fa-solid fa-cloud-arrow-up"></i>
                  <span>Tap to upload a photo</span>
                  <span className="crp-upload-zone__hint">JPG, PNG, WEBP</span>
                  <input type="file" accept="image/*"
                    onChange={handleImageChange} style={{ display: 'none' }} />
                </label>
              )}
            </div>

            <div className="form-field">
              <label>Video <span className="crp-opt">(optional)</span></label>
              <label className="input-wrap input-wrap--file">
                <i className="fa-solid fa-video"></i>
                <span className="crp-file-name">
                  {videoFile ? videoFile.name : 'Tap to upload a video'}
                </span>
                {videoFile && (
                  <button className="crp-clear-btn"
                    onMouseDown={e => { e.preventDefault(); setVideoFile(null) }}>
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                )}
                <input type="file" accept="video/*"
                  onChange={e => setVideoFile(e.target.files[0] || null)}
                  style={{ display: 'none' }} />
              </label>
            </div>
          </div>
        )}

        {/* Step 5 */}
        {currentStep === 5 && (
          <div className="crp-card">
            <h2 className="crp-card__title">Review your recipe</h2>
            <p className="crp-card__hint">Check everything below. Use Edit to go back and make changes.</p>

            
            <ReviewSection title="Basic Information" onEdit={() => goToStep(1)}>
              <div className="crp-review-grid">
                <ReviewItem label="Name"        value={basicInfo.name} />
                <ReviewItem label="Description" value={basicInfo.description || 'â€”'} />
                <ReviewItem label="Category"
                  value={categories.find(c => String(c.id) === String(basicInfo.categoryId))?.name || 'â€”'} />
                <ReviewItem label="Region"      value={basicInfo.regionOfOrigin || 'â€”'} />
                <ReviewItem label="Prep time"
                  value={basicInfo.prepTimeMinutes ? `${basicInfo.prepTimeMinutes} min` : 'â€”'} />
                <ReviewItem label="Cook time"
                  value={basicInfo.cookTimeMinutes ? `${basicInfo.cookTimeMinutes} min` : 'â€”'} />
                <ReviewItem label="Servings"    value={basicInfo.servings} />
              </div>
            </ReviewSection>

            
            <ReviewSection title="Ingredients" onEdit={() => goToStep(2)}>
              {ingredients.map((row, index) => {
                const unitName = units.find(u => String(u.id) === String(row.unitId))?.name || ''
                return (
                  <div key={row.rowId} className="crp-review-row">
                    <span className="crp-badge">#{index + 1}</span>
                    <span className="crp-review-row__name">{row.ingredientName}</span>
                    <span className="crp-review-row__qty">{row.quantity} {unitName}</span>
                    {row.notes && (
                      <span className="crp-review-row__note">â€” {row.notes}</span>
                    )}
                  </div>
                )
              })}
            </ReviewSection>

            
            <ReviewSection title="Instructions" onEdit={() => goToStep(3)}>
              {instructions.map((row, index) => (
                <div key={row.rowId} className="crp-review-ins">
                  <span className="crp-badge">Step {index + 1}</span>
                  <p className="crp-review-ins__text">{row.actualInstruction}</p>
                  {row.estimatedMinutes && (
                    <p className="crp-review-ins__time">{row.estimatedMinutes} min</p>
                  )}
                </div>
              ))}
            </ReviewSection>

            <ReviewSection title="Media" onEdit={() => goToStep(4)}>
              {imagePreview
                ? <img src={imagePreview} alt="Cover" className="crp-review-img" />
                : <p className="crp-review-empty">No cover photo added</p>
              }
              {videoFile
                ? <p className="crp-review-file">{videoFile.name}</p>
                : <p className="crp-review-empty">No video added</p>
              }
            </ReviewSection>
          </div>
        )}

        
        <div className="crp-nav">
          {currentStep > 1 && (
            <button className="crp-btn crp-btn--secondary"
              onClick={handleBack} disabled={submitting}>
              Back
            </button>
          )}
          <div className="crp-nav__spacer" />
          {currentStep < STEPS.length ? (
            <button className="crp-btn crp-btn--primary" onClick={handleContinue}>
              Continue
            </button>
          ) : (
            <button className="crp-btn crp-btn--primary"
              onClick={handleSubmit} disabled={submitting}>
              {submitting
                ? <><i className="fa-solid fa-spinner fa-spin"></i> Submittingâ€¦</>
                : 'Submit recipe'
              }
            </button>
          )}
        </div>

      </div>
    </div>
  )
}

// Small reusable sub-components

function ReviewSection({ title, onEdit, children }) {
  return (
    <div className="crp-review-section">
      <div className="crp-review-section__header">
        <h3>{title}</h3>
        <button className="crp-edit-btn" onClick={onEdit}>Edit</button>
      </div>
      <div className="crp-review-section__body">{children}</div>
    </div>
  )
}

function ReviewItem({ label, value }) {
  return (
    <div className="crp-review-item">
      <span className="crp-review-item__label">{label}</span>
      <span className="crp-review-item__value">{value}</span>
    </div>
  )
}

=== FILE: \src\pages\ForgotPassword.jsx ===

import React, { useState } from 'react'
import { forgotPassword } from '../services/authService';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(e) {
        e.preventDefault()
        setMessage('')
        setError('')
        setLoading(true)

        try{
            const data = await forgotPassword(email)
            setMessage(data.message)
        }catch(err){
            err.response?.data?.message || 'Something went wrong. Please try again.'
        }finally{
            setLoading(false)
        }
    }
  return (
    <div className='auth-page'>
      <div className="auth-card">
        <div className="auth-header">
            <div className="auth-logo-circle">
                <i className='fa-solid fa-lock'></i>
            </div>
            <h1 className='auth-title'>Forgot password?</h1>
            <p className='auth-subtitle'>Enter your email and we will send you a reset link</p>
        </div>
        {message && (
            <div className='auth-success'>
                <i className='fa-solid fa-circle-check'></i>
                {message}
            </div>
        )}

        {error && (
            <div className='auth-error'>
                <i className='fa-solid fa-circle-exclamation'></i>
                {error}
            </div>
        )}
        {!message && (
            <form onSubmit={handleSubmit} className='auth-form'>
                <div className="form-field">
                    <label>Email address</label>
                    <div className="input-wrap">
                        <i className='fa-regular fa-envelope'></i>
                        <input 
                            type="text" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='your@email.com'
                            required
                            autoComplete='email'
                        />
                    </div>
                </div>
                <button
                    type='submit'
                    className='auth-submit-btn'
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <i className='fa-solid fa-spinner fa-spin'></i>
                            Sending link...
                        </>
                    ) : 'Send reset link'}

                </button>
            </form>
        )}
        <p className='auth-switch'>
            Remember your password?{' '}
            <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default ForgotPassword

=== FILE: \src\pages\HomePage.jsx ===

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getRecipes, getCategories, getLatestRecipes } from '../services/recipeService'
import './styles/HomePage.css'


const trendingRecipes = [
    {
        id: 4,
        name: "Achu soup",
        category: "Soup",
        time: "74 min",
        rating: "4.9",
        likes: 342,
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300&q=90"
    },
    {
        id: 1,
        name: "Achu soup",
        category: "Soup",
        time: "74 min",
        rating: "4.9",
        likes: 200,
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300&q=90"
    },
    {
        id: 2,
        name: "Achu soup",
        category: "Soup",
        time: "74 min",
        rating: "4.9",
        likes: 190,
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300&q=90"
    },
    {
        id: 3,
        name: "Achu soup",
        category: "Soup",
        time: "74 min",
        rating: "4.9",
        likes: 100,
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300&q=90"
    },
]

const HomePage = ({categories}) => {

    const [activeChip, setActiveChip] = useState('');
    const [allRecipes, setAllRecipes] = useState([]);
    const [latestRecipes, setLatestRecipes] = useState([]);
    const [error, setError] = useState('');
    const [hasMore, setHasMore] = useState(false)
    const [loadingMore, setLoadingMore] = useState(false)
    const [cursor, setCursor] = useState(null)
    const bottomRef = useRef()
    const navigate = useNavigate();



    // Initial fetch
    useEffect(() => {
        const fetchInitial = async () => {
            try{
                const data = await getRecipes()
                setAllRecipes(data.recipes)
                setCursor(data.nextCursor)
                setHasMore(data.hasMore)
            }catch{
                setError('Failed to load recipes')
            }
        }
        fetchInitial()
    }, [])
    // Fetch next batch

    const fetchMore = useCallback(async () => {
        if(loadingMore || !hasMore || !cursor) return 
        setLoadingMore(true)
        try{
            const data = await getRecipes(null, null, cursor)
            setAllRecipes(prev => [...prev, ...data.recipes])
            setCursor(data.nextCursor)
            setHasMore(data.hasMore)
        }catch{
        }finally{
            setLoadingMore(false)
        }
    }, [loadingMore, hasMore, cursor])

    // observer

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if(entries[0].isIntersecting) fetchMore()
            },
        {threshold: 0.1}
        )
        if(bottomRef.current) observer.observe(bottomRef.current)
            return () => observer.disconnect()
    }, [fetchMore])


    useEffect(() => {
        getLatestRecipes().then(setLatestRecipes).catch(() => {})
    }, [])
    function handleChipClick(categoryId){
        setActiveChip(categoryId);
        if(categoryId !== ''){
            navigate(`/recipes?categoryId=${categoryId}`)
        }
    }
    function handleCardClick(id){
        navigate(`/recipes/${id}`)
    }
  return (
    <div className='home-page'>
      <section className='hero'>
        <img 
            src="https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=90" 
            alt="Cameroonian dish"
            className='hero-image'
        />
        <div className="hero-overlay" />
        <div className="hero-content">
            <p className='hero-sub'>Discover Cameroon through food</p>
            <h1 className='hero-title'>Authentic recipes, <br />rich heritage</h1>
            <p className='hero-description'>
                Explore a variety of traditional Cameroonian
                 recipes with full nutritional information.
            </p>
            <button className='hero-btn' onClick={() => navigate('/recipes')}>
                Explore recipes
            </button>
        </div>
      </section>

      <div className="chips-wrapper">
        <div className="chips">
            {categories.map((cat) => (
                <button
                    key={cat.id}
                    className={`chip ${activeChip === cat.id ? 'active' : ''}`}
                    onClick={() => handleChipClick(cat.id)}
                >
                    {cat.name}
                </button>
            ))}
        </div>
      </div>

      <section className='home-section'>
            <div className='section-header'>
                <h2>Latest recipes</h2>
                <Link to="/recipes?sort=latest">Seel all</Link>
            </div>
            <div className="scroll-cards">
                {latestRecipes.map((recipe) => (
                    <article
                        key={recipe.id}
                        className='recipe-card scroll-card'
                        onClick={() => handleCardClick(recipe.id)}
                    >
                        <div className="card-image">
                            <img src={recipe.imageUrl} alt={recipe.name} />
                        </div>
                        <div className="card-body">
                            <h3>{recipe.name}</h3>
                            <div className="card-meta">
                                <span className='card-rating'>â˜… {recipe.averageRating}</span>
                                <span className='card-time'>{recipe.time}</span>
                            </div>
                            <span className={`card-tag ${recipe.categoryName}`}>
                                {recipe.categoryName}
                            </span>
                        </div>
                    </article>
                ))}
            </div>
      </section>

      {/* TRENDING */}

      <section className='home-section'>
            <div className="section-header">
                <h2>Trending this week</h2>
                <Link to="/recipes?sort=trending">See All</Link>
            </div>
            <div className="trending-list">
                {trendingRecipes.map((recipe) => (
                    <article
                        key={recipe.id}
                        className='trending-item'
                        onClick={() => handleCardClick(recipe.id)}
                    >
                        <div className="trending-image">
                            <img src={recipe.image} alt={recipe.name} />
                        </div>
                        <div className="trending-body">
                            <h3>{recipe.name}</h3>
                            <p>{recipe.category} . {recipe.time}</p>
                        </div>
                        <div className="trending-right">
                            <span className='trending-rating'>â˜… {recipe.rating}</span>
                            <span className='trending-likes'>
                                <i className='fa-solid fa-fire'></i>
                                {recipe.likes} likes
                            </span>
                        </div>
                    </article>
                ))}
            </div>
      </section>

      {/* MORE RECIPES */}

      <section className='home-section'>
          <h2>More recipes</h2>
          <div className="recipes-grid">
            {allRecipes.map((recipe) => (
                <article
                    key={recipe.id}
                    className='recipe-card'
                    onClick={() => handleCardClick(recipe.id)}
                >
                    <div className="card-image">
                        <img src={recipe.imageUrl} alt={recipe.name} />
                    </div>
                    <div className="card-body">
                        <h3>{recipe.name}</h3>
                        <div className="card-meta">
                            <span className='card-rating'>â˜… 4.8</span>
                            <span className='card-time'>40 min</span>
                        </div>
                    </div>
                </article>
            ))}
          </div>
          <div ref={bottomRef}/>
          {loadingMore && <p className='recipes-loading-more'>Loading more...</p>}
      </section>
    </div>
  )
}

export default HomePage

=== FILE: \src\pages\LoginPage.jsx ===

import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { decodeToken, loginUser } from '../services/authService';
import './styles/AuthPage.css'

const LoginPage = ({onLoginSuccess}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/'

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true)

    try{
      const data = await loginUser(email, password);
      const decoded = decodeToken(data.accessToken)
      

      const user = {
        id: decoded.sub,
        email: decoded.email,
        firstName: decoded.email.split('@')[0],
        roles: decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
      }
      onLoginSuccess(user, data.accessToken)
      navigate(redirect, { replace: true })

    }catch(error){
      setError(
        error.response?.data?.message || 'Invalid email or password. Please try again.'
      );
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className='auth-page'>
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo-circle">
            <i className='fa-solid fa-bowl-food'></i>
          </div>
          <h1 className='auth-title'>Welcome back</h1>
          <p className='auth-subtitle'>Sign in to your CamEats account</p>
        </div>
        {error && (
          <div className='auth-error'>
              <i className='fa-solid fa-circle-exclamation'></i>
              {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='auth-form'>
            <div className="form-field">
              <label>Email address</label>
              <div className="input-wrap">
                <i className='fa-regular fa-envelope'></i>
                <input
                   type="email"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   placeholder='your@gmail.com' 
                   required
                   autoComplete='email'
                 />
              </div>
            </div>

            <div className="form-field">
              <label>Password</label>
              <div className="input-wrap">
                <i className='fa-regular fa-lock'></i>
                <input
                   type={showPassword ? 'text' : 'password'}
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   placeholder='Enter your password' 
                   required
                   autoComplete='current-password'
                 />
                 <button 
                    className='input-toggle-btn'
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label='Toggle password visibility'
                 >
                  <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                 </button>
              </div>
            </div>

            <div className="auth-forgot">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>
          <button
            type='submit'
            className='auth-submit-btn'
            disabled={loading}
          >
            {loading ? (
              <>
                <i className='fa-solid fa-spinner fa-spin'></i>
                Signing in...
              </>
            ) : 'Sign in'}
          </button>
        </form>
        <p className='auth-switch'>
          Don't have an account?{' '}
          <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage

=== FILE: \src\pages\RecipeDetailPage.jsx ===

import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { addComment, getComments, getRatingDistribution, getRecipeById, submitRating, toggleLike, toggleSaveRecipe } from '../services/recipeService'
import './styles/RecipeDetailPage.css'
import AuthPromptModal from '../components/AuthPromtModal'
const RecipeDetailPage = ({currentUser}) => {
    const {id} = useParams()
    const navigate = useNavigate()
    const location = useLocation()

    const[recipe, setRecipe] = useState(null)
    const [distribution, setDistribution] = useState(null)
    const [comments, setComments] = useState([])
    const [loading, setLoading]  = useState(true)
    const [error, setError] = useState('')


    // the like state
    const [liked, setLiked] = useState(false)
    const [likeCount, setLikeCount] = useState(0)
    const [likeLoading, setLikeLoading] = useState(false)

    const [saved, setSaved] = useState(false)
    const [saveCount, setSavedCount] = useState(0)
    const [saveLoading, setSaveLoading] = useState(false)

    // rating state

    const [userRating, setUserRating] = useState(0)
    const [hoveredRating, setHoveredRating] = useState(0)
    const [averageRating, setAverageRating] = useState(0)
    const [ratingCount, setRatingCount] = useState(0)

    // servings state
    const [servings, setServings] = useState(1)

    // comment state
    const [commentText, setCommentText] = useState('')
    const [commentLoading, setCommentLoading] = useState(false)
    const [replyingTo, setReplyingTo] = useState(null)
    const [replyText, setReplyText] = useState('')

    const [authModal, setAuthModal] = useState({open: false, message: ''})

    function showAuthModal(message){
        setAuthModal({open: true, message})
    }

    function closeAuthModal(){
        setAuthModal({open: false, message: ''})
    }

    useEffect(() => {
        const fetchAll = async () => {
            setLoading(true)
            setError('')
            try{
                const [recipeData, distributionData, commentsData] = await Promise.all([
                    getRecipeById(id),
                    getRatingDistribution(id),
                    getComments(id)
                ])

                setRecipe(recipeData)
                setDistribution(distributionData)
                setComments(commentsData.comments || [])
                setLiked(recipeData.userLiked)
                setLikeCount(recipeData.likeCount)
                setSaved(recipeData.userSaved)
                setUserRating(recipeData.userRating || 0)
                setAverageRating(recipeData.averageRating || 0)
                setRatingCount(recipeData.ratingCount || 0)
                setServings(recipeData.servings)
            }catch{
                setError('Failed to load recipe')
            }finally{
                setLoading(false)
            }
        }
        fetchAll()
    }, [id])

    async function handleLike() {
        if(!currentUser){
        
            showAuthModal('Sign in to like this recipe')
            return
        }
        setLikeLoading(true)
        try{
            const data = await toggleLike(id)
            setLiked(data.userLiked)
            setLikeCount(data.likeCount)
        }catch{

        }finally{
            setLikeLoading(false)
        }
    }

    async function handleSave(){
        if(!currentUser){
            showAuthModal('Sign in to save this recipe')
            return
        }
        setSaveLoading(true)
        try{
            const data = await toggleSaveRecipe(id)
            setSaved(data.isSaved)
            setSavedCount(data.saveCount)
        }catch{

        }finally{
            setSaveLoading(false)
        }
    }


    async function handleRating(score) {
        if(!currentUser){
            showAuthModal('Sign in to rate this recipe')
            return
        }
        try{
            const data = await submitRating(id, score)
            setUserRating(data.userRating)
            setAverageRating(data.averageRating)
            setRatingCount(data.ratingCount)
        }catch{

        }
    }

    // Comments
    async function handleAddComment(e) {
        e.preventDefault()
        if(!currentUser){
            showAuthModal('Sign in to comment on this recipe')
            return
        }
        if(!commentText.trim()) return
        setCommentLoading(true)
        try{
            const data = await addComment(id, commentText.trim())
            setComments([data.comment, ...comments])
            setCommentText('')
        }catch{

        }finally{
            setCommentLoading(false)
        }
    }

    // Reply handler

    async function handleAddReply(parentId) {
        if(!currentUser){
            showAuthModal('Sign in to reply to this comment')
            return
        }
        if(!replyText.trim()) return
        try{
            const data = await addComment(id, replyText.trim(), parentId)
            setComments(comments.map(c =>
                c.id === parentId ? {...c, replies: [...(c.replies || []), data.comment]} : c
            ))
            setReplyText('')
            setReplyingTo(null)
        }catch{

        }
    }
    function handleSaveClick(){
        if(!currentUser){
            showAuthModal('Sign in to save this recipe')
        }
    }

    function handleCommentFocus(){
        if(!currentUser){
            showAuthModal('Sign in to comment on this recipe')
        }
    }

    function adjustQuantity(baseQuantity){
        if(!recipe) return baseQuantity
        const ratio = servings /recipe.servings
        const result = baseQuantity * ratio
        return Number.isInteger(result) ? result : parseFloat(result.toFixed(1))
    }
    if(loading){
    return (
        //recipe details page skeleton
        <div className='detail-page'>
            <div className="skeleton detail-hero-skeleton"/>
            <div className="detail-header">
                <div style={{display: 'flex', gap: '8px', marginBottom: '12px'}}>
                    <div className="skeleton skeleton-tag"/>
                    <div className="skeleton skeleton-tag"/>
                </div>
                <div className="skeleton skeleton-title"/>
                <div className="skeleton skeleton-title" style={{width: '60%'}}/>
                <div className="skeleton skeleton-text" style={{marginTop: '12px'}}/>
                <div className="skeleton skeleton-text"/>
                <div className="skeleton skeleton-text" style={{width: '75%'}}/>

                <div style={{display: 'flex', gap: '12px', margin: '16px 0'}}>
                    <div className="skeleton skeleton-btn"/>
                    <div className="skeleton skeleton-btn"/>
                </div>

                <div style={{display: 'flex', gap: '24px'}}>
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} style={{display: 'flex', flexDirection: "column", gap: '6px'}}>
                             <div className="skeleton skeleton-value"/>
                             <div className="skeleton skeleton-label"/>
                        </div>
                    ))}
                </div>
            </div>
            <hr className='detail-divider'/>
            <div style={{display: 'flex', alignItems: 'center', gap: '12px', padding: '0 16px'}}>
                <div className="skeleton skeleton-avatar"/>
                <div style={{display: 'flex', flexDirection: 'column', gap: '6px'}}>
                    <div className="skeleton skeleton-text" style={{width: '120px'}}/>
                    <div className="skeleton skeleton-tag" style={{width: '80px'}}/>
                </div>
            </div>
            <hr  className='detail-divider'/>

             <section className='detail-section'>
                <div className='skeleton skeleton-section-title'/>
                {[1,2,3,4,5].map(i => (
                    <div key={i} className='skeleton skeleton-ingredient'/>
                ))}
            </section>

            <hr className='detail-divider'/>

             <section className='detail-section'>
                <div className='skeleton skeleton-section-title'/>
                {[1,2,3].map(i => (
                    <div key={i} style={{display: 'flex', gap: '12px', marginBottom: '16px'}}>
                        <div className='skeleton skeleton-step-number'/>
                        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '6px'}}>
                            <div className='skeleton skeleton-text'/>
                            <div className='skeleton skeleton-text'/>
                            <div className='skeleton skeleton-text' style={{width: '50%'}}/>
                        </div>
                    </div>
                ))}
            </section>


        </div>
    )
}
    if(error || !recipe){
        return(
            <div className='detail-error'>
                <p>{error || 'Recipe not found'}</p>
            </div>
        )
    }
    return(
        <div className='detail-page'>

            {authModal.open && (
                <AuthPromptModal 
                message={authModal.message}
                onClose={closeAuthModal}
                redirectPath={location.pathname}
                />
            )}

            <div className="detail-hero">
                <img src={recipe.imageUrl} alt={recipe.name} className='detail-hero-img' />
                <div className="detail-hero-actions">
                    <button className='hero-action-btn' aria-label='Share'>
                        <i className='fa-solid fa-share-nodes'></i>
                    </button>
                </div>
            </div>
            {recipe.videoUrl && (
                <div className='detail-video'>
                    <video controls poster={recipe.imageUrl} src={recipe.videoUrl}/>
                    <p>
                        <i className='fa-solid fa-circle-play'></i>
                        Watch how to make this recipe
                    </p>
                </div>
            )}


            <div className="detail-header">
                <div className="detail-tags">
                    {recipe.category?.name && (
                        <span className='tag orange'>{recipe.category.name}</span>
                    )}
                    {recipe.regionOfOrigin && (
                        <span className='tag neutral'>{recipe.regionOfOrigin}</span>
                    )}
                </div>
                <h1 className='detail-title'>{recipe.name}</h1>
                {recipe.description && (
                    <p className='detail-description'>{recipe.description}</p>
                )}

                <div className="detail-actions">
                    <button
                        className={`like-btn ${liked ? 'liked' : ''}`}
                        onClick={handleLike}
                        disabled={likeLoading}
                    >
                        <i className={`fa-${liked ? 'solid' : 'regular'} fa-heart`}></i>
                        {likeCount} {likeCount === 1 ? 'Like' : 'Likes'}
                    </button>
                    <button className={`save-btn ${saved ? 'saved' : ''}`}
                        onClick={handleSave}
                        disabled={saveLoading}
                    >
                        <i className={`fa-${saved ? 'solid' : 'regular'} fa-bookmark`}></i>
                        {saved ? 'Saved' : 'Save recipe'}
                    </button>
                </div>

                <div className="stats-bar">
                    <div className="stat">
                        <span className='stat-value rating'>â˜… {averageRating > 0 ? averageRating.toFixed(1) : 'N/A'}</span>
                        <span className='stat-label'>Rating</span>
                    </div>
                    <div className="stat">
                        <span className='stat-value'>{recipe.prepTimeMinutes}m</span>
                        <span className='stat-label'>Prep</span>
                    </div>
                    {recipe.cookTimeMinutes > 0 && (
                        <div className='stat'>
                            <span className='stat-value'>{recipe.cookTimeMinutes}m</span>
                             <span className='stat-label'>Cook</span>
                        </div>
                    )}
                         <div className='stat'>
                            <span className='stat-value'>{recipe.servings}</span>
                             <span className='stat-label'>Serves</span>
                        </div>
                </div>
            </div>
            <hr className='detail-divider'/>
            <div className="contributor">
                <div className="contributor-avatar">
                    {recipe.createdBy?.imageUrl ? (

                        <img src={recipe?.createdBy.imageUrl} alt="" />
                    ) : (

                       <span>{recipe.createdBy?.name?.charAt(0).toUpperCase()}</span>
                    )}
               
                </div>
                <div className="contributor-info">
                    <span className='contributor-name'>{recipe.createdBy?.fullName}</span>
                    <span className='contributor-date'>
                        {new Date(recipe.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </span>
                </div>
            </div>

            <hr  className='detail-divider'/>

            <section className='detail-section'>
                <div className="detail-section-header">
                    <h2>Ingredients</h2>
                    <div className="servings-adjuster">
                        <button 
                            className='servings-btn'
                            onClick={() => setServings(s => Math.max(1, s - 1))}
                        >
                        <i className='fa-solid fa-minus'></i>
                        </button>
                        <span>{servings} {servings === 1 ? "serving" : 'servings'}</span>
                        <button
                            className='servings-btn'
                            onClick={() => setServings(s => Math.min(50, s + 1))}
                        >
                            <i className='fa-solid fa-plus'></i>
                        </button>
                    </div>
                </div>

                <ul className='ingredients-list'>
                    {recipe.ingredients.map((ing) => (
                        <li key={ing.ingredientId} className='ingredient-item'>
                            <span className='ingredient-bullet'>
                                <i className='fa-solid fa-circle'></i>
                            </span>
                            <span className='ingredient-name'>
                                {ing.ingredientName}
                                {ing.notes && (
                                    <span className='ingredient-notes'>({ing.notes})</span>
                                )}
                            </span>
                            <span className='ingredient-qty'>
                                {adjustQuantity(ing.quantity)} {ing.unit}
                            </span>
                        </li>
                    ))}
                </ul>
            </section>

            <hr  className='detail-divider'/>
            <section className='detail-section'>
                <h2 className='detail-section-title'>Instructions</h2>
                <ol className='instructions-list'>
                    {recipe.instructions.map((step) => (
                        <li key={step.stepNumber} className='instruction-step'>
                            <div className="step-number">{step.stepNumber}</div>
                            <div className="step-content">
                                <p>{step.instruction}</p>
                                {step.estimatedMinutes > 0 && (
                                    <span className='step-time'>
                                        <i className='fa-regular fa-clock'></i>
                                        {step.estimatedMinutes} min
                                    </span>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <hr className='detail-divider'/>

            {recipe.nutrition && (
                <section className='detail-section'>
                    <div className="detail-section-header">
                        <h2>Nutrition per serving</h2>
                        <span className='nutrition-badge'>
                            <i className='fa-solid fa-leaf'></i>
                            Per serving
                        </span>
                    </div>
                    <div className="nutrition-grid">
                        <div className="nutrition-card">
                            <span className='nutrition-icon calories'>
                                <i className='fa-solid fa-fire'></i>
                            </span>
                            <span className='nutrition-value calories'>
                                {Math.round(recipe.nutrition.calories)}
                            </span>
                            <span className='nutrition-label'>Calories</span>
                            <span className='nutrition-unit'>kcal</span>
                        </div>
                        <div className="nutrition-card">
                            <span className='nutrition-icon protein'>
                                <i className='fa-solid fa-dumbbell'></i>
                            </span>
                            <span className='nutrition-value protein'>
                                {Math.round(recipe.nutrition.proteins)}g
                            </span>
                            <span className='nutrition-label'>Protein</span>
                            <span className='nutrition-unit'>grams</span>
                        </div>
                        <div className="nutrition-card">
                            <span className='nutrition-icon carbs'>
                                <i className='fa-solid fa-wheat-awn'></i>
                            </span>
                            <span className='nutrition-value carbs'>
                                {Math.round(recipe.nutrition.carbohydrates)}g
                            </span>
                            <span className='nutrition-label'>Carbs</span>
                            <span className='nutrition-unit'>grams</span>
                        </div>
                        <div className="nutrition-card">
                            <span className='nutrition-icon fats'>
                                <i className='fa-solid fa-droplet'></i>
                            </span>
                            <span className='nutrition-value fats'>
                                {Math.round(recipe.nutrition.fats)}g
                            </span>
                            <span className='nutrition-label'>Fats</span>
                            <span className='nutrition-unit'>grams</span>
                        </div>
                        <div className="nutrition-card">
                            <span className='nutrition-icon fiber'>
                                <i className='fa-solid fa-seedling'></i>
                            </span>
                            <span className='nutrition-value fiber'>
                                {Math.round(recipe.nutrition.fibers ?? 0)}g
                            </span>
                            <span className='nutrition-label'>Fiber</span>
                            <span className='nutrition-unit'>grams</span>
                        </div>
                        <div className="nutrition-card">
                            <span className='nutrition-icon sodium'>
                                <i className='fa-solid fa-shaker'></i>
                            </span>
                            <span className='nutrition-value sodium'>
                                {Math.round(recipe.nutrition.sodium ?? 0)}g
                            </span>
                            <span className='nutrition-label'>Sodium</span>
                            <span className='nutrition-unit'>mg</span>
                        </div>
                    </div>
                </section>
            )}

            <hr  className='detail-divider'/>

            <section className='detail-section'>
                <div className="detail-section-header">
                    <h2>Ratings</h2>
                    <span className='ratings-count'>{ratingCount} ratings</span>
                </div>

                <div className="ratings-summary">
                    <div className="ratings-score">
                        <span  className='score-number'>
                            {averageRating > 0 ? averageRating.toFixed(1) : '-'}
                        </span>
                        <div className="score-stars">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <i
                                    key={star}
                                    className={`fa-${averageRating >= star ? 'solid' : 'regular'} fa-star`}
                                >
                                </i>
                            ))}
                        </div>
                        <span className='score-label'>out of 5</span>
                    </div>
                    {distribution && (
                        <div className='ratings-bars'>
                            {[5, 4, 3, 2, 1].map((star) => {
                                const key = `${['five', 'four', 'three', 'two', 'one'][5 - star]}Star`
                                const count = distribution[key] || 0
                                const percent = ratingCount > 0
                                ? Math.round((count / ratingCount) * 100) : 0

                                return (
                                    <div key={star} className='rating-bar-row'>
                                        <span className='bar-label'>{star}</span>
                                        <div className='bar-track'>
                                            <div
                                                className='bar-fill'
                                                style={{width: `${percent}%`}}
                                            />
                                        </div>
                                        <span className='bar-percent'>{percent}%</span>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>

                <div className="rate-box">
                    <p className='rate-box-title'>
                        {currentUser 
                        ? userRating > 0 
                        ? `Your rating: ${userRating} star${userRating > 1 ? 's' : ''}`
                        : 'Rate this recipe'
                        : 'Sign in to rate this recipe'}
                    </p>
                    <div className="star-rating">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <i 
                            key={star}
                            className={`fa-${(hoveredRating || userRating) >= star ? 'solid' : 'regular'} fa-star star`}
                            onMouseEnter={() => currentUser && setHoveredRating(star)}
                            onMouseLeave={() => setHoveredRating(0)}
                            onClick={() => handleRating(star)}>
                            </i>
                        ))}
                    </div>
                </div>
            </section>

            <hr  className='detail-divider'/>

            <section className='detail-section'>
                <div className="detail-section-header">
                    <h2>Comments</h2>
                    <span className='comments-count'>{comments.length} {comments.length === 1 ? 'comment' : 'comments'}</span>
                </div>

                <div className="comment-input-row">
                    <div className="comment-avatar" style={{backgroundColor: '#c75b2a'}}>
                        {currentUser
                        ? currentUser.firstName?.charAt(0).toUpperCase()
                        : <i className='fa-regular fa-user'></i>}
                    </div>
                    <form onSubmit={handleAddComment} className='comment-input-wrap'>
                        <input 
                             type="text"
                             className='comment-input'
                             placeholder={currentUser ? 'Add a comment...' : 'Sign in to comment'}
                             value={commentText}
                             onChange={(e) => setCommentText(e.target.value)}
                             onFocus={() => {
                                if(!currentUser) showAuthModal('Sign in to comment on this recipe')
                             }} 
                        />
                        <button
                            type='submit'
                            className='comment-send'
                            disabled={commentLoading || !commentText.trim()}
                        >
                            {commentLoading 
                            ? <i className='fa-solid fa-spinner fa-spin'></i>
                            : <i className='fa-solid fa-paper-plane'></i>}
                        </button>
                    </form>
                </div>

                <div className="comments-list">
                    {comments.length === 0 && (
                        <p className='no-comments'>
                            No comments yet. Be first to comment!
                        </p>
                    )}
                    {comments.map((comment) => (
                        <div key={comment.id} className='comment'>
                            <div className="comment-avatar">
                                {comment.imageUrl ? (

                                    <img src={comment.imageUrl} alt="pic" />
                                ) 
                                : ( <span>{comment.username.charAt(0).toUpperCase()}</span>) 
                            }
                                
                            </div>
                            <div className="comment-body">
                                <div className="comment-meta">
                                    <span className='comment-name'>{comment.username}</span>
                                    <span className='comment-time'>
                                        {new Date(comment.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <p className='comment-text'>{comment.content}</p>
                                <button 
                                onClick={() => {
                                    if(!currentUser){
                                        showAuthModal('Sign in to reply to comments')
                                        return
                                    }
                                    setReplyingTo(replyingTo === comment.id ? null : comment.id)
                                }}
                                className='comment-reply-btn'>
                                    <i className='fa-regular fa-comment'></i>
                                    Reply
                                </button>

                                {replyingTo === comment.id && (
                                <div className='reply-input-row'>
                                    <input 
                                        type='text'
                                        className='reply-input'
                                        placeholder='write a reply...'
                                        value={replyText}
                                        onChange={(e) => setReplyText(e.target.value)}
                                        autoFocus
                                    />
                                    <button
                                        className='reply-send-btn'
                                        onClick={() => handleAddReply(comment.id)}
                                        disabled={!replyText.trim()}
                                    >
                                        <i className='fa-solid fa-paper-plane'></i>
                                    </button>

                                    <button 
                                        className='reply-cancel-btn'
                                        onClick={() =>{
                                            setReplyingTo(null)
                                            setReplyText('')
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                                )}

                                {comment.replies && comment.replies.length > 0 && (
                                    <div className='replies-list'>
                                        {comment.replies.map((reply) => (
                                            <div key={reply.id} className='comment reply'>
                                                <div
                                                    className='comment-avatar'
                                                    style={{backgroundColor: '#e8903a'}}
                                                >
                                                    {reply.username.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="comment-body">
                                                    <div className="comment-meta">
                                                        <span className='comment-name'>{reply.username}</span>
                                                        <span className='comment-time'>
                                                            {new Date(reply.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                    <p className='comment-text'>{reply.content}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default RecipeDetailPage

=== FILE: \src\pages\RecipesPage.jsx ===

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getRecipes, getRecipesByHealthCondition } from '../services/recipeService';
import './styles/RecipesPage.css'

const RecipesPage = ({categories, healthConditions}) => {
    const [searchParams] = useSearchParams();
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false)
    const [error, setError] = useState("");
    const [cursor, setCursor] = useState(null)
    const [hasMore, setHasMore] = useState(false)
    const navigate = useNavigate();

    const bottomRef = useRef(null)

    const categoryId = searchParams.get('categoryId');
    const healthConditionId = searchParams.get('healthConditionId');
    const sort = searchParams.get('sort');

    const activeCategory = categories?.find((cat) => cat.id === parseInt(categoryId));
    const activeHealthCondition = healthConditions?.find((hc) => hc.id === parseInt(healthConditionId))

    const pageTitle = activeHealthCondition
        ? activeHealthCondition.name
        : activeCategory
        ? activeCategory.name 
        : sort === 'latest'
        ? 'Latest recipes'
        : sort === 'trending'
        ? 'Trending this week'
        : 'All recipes'

    const skeletonArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    // loading initial batch
    useEffect(() => {
        const fetchInitial = async () => {
            setLoading(true)
            setError('')
            setRecipes([])
            setCursor(null)
            setHasMore(false)

            try{
                let data;

                if (healthConditionId) {
                    // Fetch by health condition
                    data = await getRecipesByHealthCondition(healthConditionId);
                    
                    // Handle different response formats
                    if (Array.isArray(data)) {
                        data = { recipes: data, nextCursor: null, hasMore: false };
                    } else if (!data.recipes) {
                        // If data doesn't have recipes property, wrap it
                        data = { recipes: data, nextCursor: null, hasMore: false };
                    }
                    // If data.recipes exists, use it as is
                } else {
                    // Fetch by category or all recipes
                    data = await getRecipes(categoryId, sort, null);
                }

                // âœ… SAFETY: Always use fallback values
                setRecipes(data?.recipes || [])
                setCursor(data?.nextCursor || null)
                setHasMore(data?.hasMore || false)
                setLoading(false);
                
            } catch (error) {
                console.error('Fetch error:', error)
                setError('Failed to load recipes')
                setLoading(false);
            }
        }
        fetchInitial()
    }, [categoryId, sort, healthConditionId]) // âœ… Kept all 3 dependencies

    const fetchMore = useCallback(async () => {
        if (loadingMore || !hasMore || !cursor) return
        setLoadingMore(true)
        
        try {
            let data;
            
            if (healthConditionId) {
                // Health condition doesn't support pagination yet
                setLoadingMore(false);
                return;
            } else {
                data = await getRecipes(categoryId, sort, cursor)
            }

            setRecipes(prev => [...prev, ...(data?.recipes || [])])
            setCursor(data?.nextCursor || null)
            setHasMore(data?.hasMore || false)
        } catch (error) {
            console.error('Fetch more error:', error)
        } finally {
            setLoadingMore(false)
        }
    }, [loadingMore, hasMore, cursor, categoryId, sort, healthConditionId])

    // implementing the intersectionObserver for the div at bottom
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    fetchMore()
                }
            },
            { threshold: 0.1 }
        )
        if (bottomRef.current) observer.observe(bottomRef.current)
        return () => observer.disconnect()
    }, [fetchMore])

    function handleCardClick(id){
        navigate(`/recipes/${id}`);
    }

    const SkeletonCard = () => (
        <article className='recipe-card skeleton'>
            <div className='card-image skeleton-shimmer'></div>
            <div className='card-body'>
                <h3 className='skeleton-text skeleton-shimmer'></h3>
                <div className="card-meta">
                    <span className='skeleton-text skeleton-shimmer' style={{width: '60px'}}></span>
                </div>
                <span className='card-tag skeleton-text skeleton-shimmer' style={{width: '80px'}}></span>
            </div>
        </article>
    )

    return (
        <div className='recipes-page'>
            <div className='recipes-page-header'>
                <h1 className='recipes-page-title'>{pageTitle}</h1>
                {!loading && (
                    <p>{recipes.length} recipes</p>
                )}
            </div>
            {loading && (
                <div className='recipes-grid'>
                    {skeletonArray.map((_, index) => (
                        <SkeletonCard key={index} />
                    ))}
                </div>
            )}
            {error && (
                <div className='recipes-error'>
                    <p>{error}</p>
                </div>
            )}
            {!loading && !error && recipes.length === 0 && (
                <div className='recipes-empty'>
                    <p>No recipes found.</p>
                </div>
            )}
            {!loading && !error && (
                <div className='recipes-grid'>
                    {recipes.map((recipe) => (
                        <article
                            key={recipe.id}
                            className='recipe-card'
                            onClick={() => handleCardClick(recipe.id)}
                        >
                            <div className='card-image'>
                                {recipe.imageUrl ? (
                                    <img 
                                        src={recipe.imageUrl || null} 
                                        alt={recipe.name} 
                                    />

                                ): (
                                    <div className='no-image-placeholder'>No image</div>
                                )}
                            </div>
                            <div className="card-body">
                                <h3>{recipe.name}</h3>
                                <div className="card-meta">
                                    {recipe.averageRating > 0 && <span className='card-rating'>â˜… {recipe.averageRating}</span>}
                                </div>
                                <span className='card-tag orange'>
                                    {recipe.categoryName}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            )}
            <div ref={bottomRef}/>
            {loadingMore && (
                <p className='recipes-loading-more'>Loading more...</p>
            )}
        </div>
    )
}

export default RecipesPage

=== FILE: \src\pages\RegisterPage.jsx ===

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import { decodeToken, loginUser, registerUser } from "../services/authService";
import './styles/AuthPage.css'


const RegisterPage = ({onLoginSuccess}) => {
  const [form, setForm]  = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [profilePicture, setProfilePicture] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({...form, [e.target.name]: e.target.value});
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if(form.password !== form.confirmPassword){
      setError('Passwords do not match');
    }
    setLoading(true);

    try{
      const formData = new FormData();
      formData.append('FirstName', form.firstName);
      formData.append('LastName', form.lastName);
      formData.append('Email', form.email);
      formData.append('Password', form.password);
      if(profilePicture){
        formData.append('ProfilePictureFile', profilePicture)
      }
      await registerUser(formData);

      const loginData = await loginUser(form.email, form.password);
      const decoded = decodeToken(loginData.accessToken);

      const user = {
        id: decoded.sub,
        email: decoded,
        firstName: decoded.email.split('@')[1],
      }
      onLoginSuccess(user, loginData.accessToken);
      navigate('/', { replace: true })
    }catch(err){
      setError(err.response?.data?.message || 'Registration failed. Please try again')
    }finally{
      setLoading(false);
    }
  }
  return (
    <div className="auth-page">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo-circle">
              <i className="fa-solid fa-bowl-food"></i>
            </div>
            <h1 className="auth-title">Join CamEats</h1>
            <p className="auth-subtitle">Create your account and start exploring</p>
          </div>

          {error && (
            <div className="auth-error">
                <i className="fa-solid fa-circle-exclamation"></i>
                {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-field">
                  <label>First name</label>
                  <div className="input-wrap">
                    <i className="fa-regular fa-user"></i>
                    <input 
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="e.g Jonathan kum"
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>Last name</label>
                  <div className="input-wrap">
                    <i className="fa-regular fa-user"></i>
                    <input 
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="e.g Kebeh"
                      required
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label>Email address</label>
                  <div className="input-wrap">
                    <i className="fa-regular fa-envelope"></i>
                    <input 
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@gmail.com"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label>Password</label>
                  <div className="input-wrap">
                    <i className="fa-solid fa-lock"></i>
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      required
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="input-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                </div>
                <div className="form-field">
                  <label>Confirm password</label>
                  <div className="input-wrap">
                    <i className="fa-solid fa-lock"></i>
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repeat your password"
                      required
                    />
                    {form.confirmPassword && form.password === form.confirmPassword && (
                      <i className="fa-solid fa-circle-check input-check-icon"></i>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label>Profile picture{' '} <span className="optional">(optional)</span></label>
                  <div className="input-wrap input-wrap--file">
                    <i className="fa-regular fa-image"></i>
                    <input 
                      type="file"
                      onChange={(e) => setProfilePicture(e.target.files[0])}
                      accept="image/*"
                    />
                  </div>
                    {profilePicture && (
                      <p className="file-selected">
                        <i className="fa-solid fa-check"></i>
                        {profilePicture.name}
                      </p>
                    )}
                </div>

                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                       <i className="fa-solid fa-spinner fa-spin"></i>
                       Creating account...
                    </>
                    
                  ): 'Create account'}
                </button>
          </form>
          <p className="auth-switch">
            Already have an account? {' '}
            <Link to="/login">Sign in</Link>
          </p>
        </div>
    </div>
  )
}

export default RegisterPage

=== FILE: \src\pages\ResetPassword.jsx ===

import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { resetPassword } from '../services/authService'
import './styles/AuthPage.css'

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const email = searchParams.get('email')
  const token = searchParams.get('token')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    if(newPassword !== confirmPassword){
        setError('Passwords do not match')
        return
    }
    if(newPassword.length < 8){
        setError('Password must be at least 6 characters')
        return
    }
    setLoading(true)

    try{
        const data = await resetPassword(email, token, newPassword)
        setMessage(data.message)

        setTimeout(() => {
            navigate('/login', {replace: true})
        }, 2000);
    }catch(err){
        console.log('Full error response:', err.response?.data)
        setError(err.response?.data?.message || 'Failed to reset password.')
    }finally{
        setLoading(false)
    }
  }
  if(!email || !token){

      return (
        <div className='auth-page'>
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo-circle">
                        <i className='fa-solid fa-triangle-exclamation'></i>
                    </div>
                    <h1 className='auth-title'>Invalid link</h1>
                    <p className='auth-subtitle'>This password reset link is invalid or has expired.</p>
                </div>
                <p className='auth-switch'>
                    <Link to="/forgot-password">Request a new link</Link>
                </p>
            </div>
        </div>
      )
  }
  return(
    <div className='auth-page'>
        <div className="auth-card">
            <div className="auth-header">
                <div className="auth-logo-circle">
                    <i className='fa-solid fa-key'></i>
                </div>
                <h1 className="auth-title">Reset password</h1>
                <p className='auth-subtitle'>Enter your new password below</p>
            </div>
            {message && (
                <div className='auth-success'>
                    <i className='fa-solid fa-circle-check'></i>
                    {message} Redirecting to sign in...
                </div>
            )}
            {error && (
                <div className='auth-error'>
                    <i className='fa-solid fa-circle-exclamation'></i>
                    {error}
                </div>
            )}
            {!message && (
                <form onSubmit={handleSubmit} className=''>
                    <div className='form-field'>
                        <label>New password</label>
                        <div className="input-wrap">
                            <i className='fa-solid fa-lock'></i>
                            <input 
                                type={showPassword ? 'text' : 'password'}
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder='Enter new password'
                                required
                                autoComplete='new-password'
                            />
                            <button
                                type='button'
                                className='input-toggle-btn'
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label='Toggle password visibility'
                            >
                                <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>
                    </div>
                    <div className='form-field'>
                        <label>Confirm new password</label>
                        <div className="input-wrap">
                            <i className='fa-solid fa-lock'></i>
                            <input 
                                type={showPassword ? 'text' : 'password'}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder='Repeat new password'
                                required
                            />
                            {confirmPassword && newPassword == confirmPassword && (
                                <i className='fa-solid fa-circle-check input-check-icon'></i>
                            )}
                            <button
                                type='button'
                                className='input-toggle-btn'
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label='Toggle password visibility'
                            >
                                <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>
                    </div>
                    <button
                        type='submit'
                        className='auth-submit-btn'
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <i className='fa-solid fa-spinner fa-spin'></i>
                                Resetting...
                            </>
                        ) : 'Reset password'}
                    </button>
                </form>
            )}
            <p className='auth-switch'>
                Remember your password? {' '}
                <Link to="/login">Sign in</Link>
            </p>
        </div>
    </div>
  )
}

export default ResetPassword

=== FILE: \src\pages\SavedRecipesPage.jsx ===

import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSavedRecipes } from '../services/recipeService'
import './styles/RecipesPage.css'

const SavedRecipesPage = () => {
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        const fetchSavedRecipes = async () => {
            setLoading(true)
            setError('')
            try {
                const data = await getSavedRecipes()
                setRecipes(data || [])
            } catch (err) {
                setError('Failed to load saved recipes')
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchSavedRecipes()
    }, [])

    function handleCardClick(id) {
        navigate(`/recipes/${id}`)
    }

    const SkeletonCard = () => (
        <article className='recipe-card skeleton'>
            <div className='card-image skeleton-shimmer'></div>
            <div className='card-body'>
                <h3 className='skeleton-text skeleton-shimmer'></h3>
                <div className="card-meta">
                    <span className='skeleton-text skeleton-shimmer' style={{width: '60px'}}></span>
                </div>
                <span className='card-tag skeleton-text skeleton-shimmer' style={{width: '80px'}}></span>
            </div>
        </article>
    )

    return (
        <div className='recipes-page'>
            <div className='recipes-page-header'>
                <h1 className='recipes-page-title'>Saved Recipes</h1>
                {!loading && (
                    <p>{recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'} saved</p>
                )}
            </div>

            {loading && (
                <div className='recipes-grid'>
                    {[1, 2, 3, 4, 5, 6].map((_, index) => (
                        <SkeletonCard key={index} />
                    ))}
                </div>
            )}

            {error && (
                <div className='recipes-error'>
                    <p>{error}</p>
                </div>
            )}

            {!loading && !error && recipes.length === 0 && (
                <div className='recipes-empty'>
                    <p>You haven't saved any recipes yet.</p>
                    <p className='recipes-empty-sub'>Start exploring and save your favorite Cameroonian dishes!</p>
                    <button 
                        className='btn-primary'
                        onClick={() => navigate('/recipes')}
                        style={{marginTop: '16px'}}
                    >
                        Browse Recipes
                    </button>
                </div>
            )}

            {!loading && !error && recipes.length > 0 && (
                <div className='recipes-grid'>
                    {recipes.map((recipe) => (
                        <article
                            key={recipe.id}
                            className='recipe-card'
                            onClick={() => handleCardClick(recipe.id)}
                        >
                            <div className='card-image'>
                                <img src={recipe.imageUrl || null} alt={recipe.name} />
                            </div>
                            <div className="card-body">
                                <h3>{recipe.name}</h3>
                                <div className="card-meta">
                                    {recipe.averageRating > 0 && (
                                        <span className='card-rating'>â˜… {recipe.averageRating}</span>
                                    )}
                                </div>
                                <span className='card-tag orange'>
                                    {recipe.categoryName}
                                </span>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    )
}

export default SavedRecipesPage

=== FILE: \src\pages\SearchResultsPage.jsx ===

import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { searchRecipes } from '../services/recipeService';
import './styles/SearchResultsPage.css'

const SearchResultsPage = () => {
    const [searchParams] = useSearchParams();
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const query = searchParams.get('q');

    useEffect(() => {
        if(!query){
            setLoading(false);
            return;
        }
        const fetchResults = async () => {
            setLoading(true);
            setError('');
            try{
                const data = await searchRecipes(query)
                setRecipes(data)
            }catch{
                setError('Failed to load search results');
            }finally{
                setLoading(false);
            }
        }
        fetchResults();
    }, [query]);

    function handleCardClick(id){
        navigate(`/recipes/${id}`);
    }
  return (
    <div className='search-results-page'>
        <div className="search-results-header">
            <h1 className='search-results-title'>Results for <span>{query}</span></h1>
            {!loading && (
                <p className='search-results-count'>
                    {recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'} found
                </p>
            )}
        </div>
        {loading &&(
            <div className='search-state'>
                <p>Searching...</p>
            </div>
        )}
        {error && (
            <div className='search-state search-state--error'>
                <p>{error}</p>
            </div>
        )}
        {!loading && !error && recipes.length === 0 && (
            <div className='search-state'>
                <i className='fa-solid fa-magnifying-glass search-empty-icon'></i>
                <p>No recipes found for "{query}"</p>
                <p className='search-empty-sub'>
                    Try searching by a different name or ingredient
                </p>
            </div>
        )}
        {!loading && !error && recipes.length > 0 && (
            <div className='search-results-grid'>
                {recipes.map((recipe) => (
                    <article
                     key={recipe.id}
                     className='recipe-card'
                     onClick={() => handleCardClick(recipe.id)}
                    >
                        <div className="card-image">
                            <img src={recipe.imageUrl} alt={recipe.name} />
                        </div>
                        <div className="card-body">
                            <h3>{recipe.name}</h3>
                            <div className="card-meta">
                                    {recipe.averageRating > 0 && <span className='card-rating'>â˜… {recipe.averageRating}</span>}
                                    <span className='card-time'>{recipe.prepTimeMinutes} min</span>
                            </div>
                            <span className='card-tag orange'>{recipe.categoryName}</span>
                        </div>
                    </article>
                ))}
            </div>
        )}
    </div>
  )
}

export default SearchResultsPage

=== FILE: \src\services\authService.js ===


import axiosInstance from "../api/axiosInstance"

export const loginUser = async (email, password) => {
    const response = await axiosInstance.post('/Auth/login', {
        email,
        password
    });
    return response.data;
}

export const registerUser = async (formData) => {
    const response = await axiosInstance.post('/Auth/register', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
}

export const forgotPassword = async (email) => {
    const response = await axiosInstance.post('/Auth/forgot-password', {email});
    return response.data
}

export const resetPassword = async (email, token, newPassword) => {
    const response = await axiosInstance.post('/Auth/reset-password',
         {
            email,
            token,
            newPassword,
            confirmPassword: newPassword
            })
    return response.data
}

export const decodeToken = (token) => {
    try{
        const payload = token.split('.')[1];
        const decoded = JSON.parse(atob(payload));
        return decoded;
    }catch{
        return null;
    }
}

=== FILE: \src\services\recipeService.js ===

import axiosInstance from "../api/axiosInstance"

export const getRecipes = async (categoryId = null, sort = null, cursor = null) => {
    const params = {}
    if(categoryId) params.categoryId = categoryId;
    if(sort) params.sort = sort
    if(cursor) params.cursor = cursor
    const response = await axiosInstance.get('/Recipes/Get-recipes', {params});
    return response.data
}
export const getRecipesByHealthCondition = async (healthConditionId) => {
    const response = await axiosInstance.get('/Recipes/filter-by-health', {
        params: {healthConditionId}
    });

    return response.data
}
export const getCategories = async () => {
    const response = await axiosInstance.get('/RecipeCategory/get-recipe-categories')
    console.log("Recipe categories",response.data);
    return response.data;
}

export const getHealthConditions = async () => {
    const response = await axiosInstance.get('/Recipes/health-conditions')
    return response.data;
}

export const searchRecipes = async (term) => {
    const response = await axiosInstance.get('/Recipes/Search-recipe', {params: {term}});
    console.log("Searched recipes", response.data);
    return response.data;
}

export const getRecipeById = async (id) => {
    const response = await axiosInstance.get(`/Recipes/${id}`)
    return response.data
}

export const getRatingDistribution = async (recipeId) => {
    const response = await axiosInstance.get(`/recipes/${recipeId}/ratings/distribution`)
    return response.data
}

export const submitRating = async(recipeId, score) => {
    const response = await axiosInstance.post(`/recipes/${recipeId}/ratings?score=${score}`)
    return response.data
}

export const toggleLike = async (recipeId) => {
    const response = await axiosInstance.post(`/recipes/${recipeId}/likes/toggle`)
    return response.data
}
export const getComments = async (recipeId) => {
    const response = await axiosInstance.get(`/recipes/${recipeId}/comments`)
    return response.data
}

export const getLatestRecipes = async () => {
    const response = await axiosInstance.get("/recipes/latest-recipes")
    return response.data
}

export const addComment = async (recipeId, content, parentCommentId = null) => {
    const response = await axiosInstance.post(`/recipes/${recipeId}/comments`, {
        content,
        parentCommentId
    })
    return response.data
}

export const getIngredients = async () => {
    const response = await axiosInstance.get('/Ingredients/Get-all-ingredients')
    return response.data
}
export const getUnits = async () => {
    const response = await axiosInstance.get('/IngredientUnits/Get-ingredient-units')
    return response.data
}
export const createRecipe = async (formData) => {
    const response = await axiosInstance.post('/Recipes/Add-recipe', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
    return response.data
}

export const toggleSaveRecipe = async (recipeId) =>{
    const response = await axiosInstance.post(`SavedRecipes/toggle-save/${recipeId}`);
    return response.data;
}

export const getSavedRecipes = async () => {
    const response = await axiosInstance.get('SavedRecipes/my-saved-recipes');
    return response.data;
}

export const checkIsRecipeSaved = async (recipeId) => {
    const response = await axiosInstance.get(`SavedRecipes/is-saved${recipeId}`);
    return response.data;
}

=== FILE: \src\App.jsx ===

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import MenuOverlay from "./components/MenuOverlay"
import { Route, Routes, useNavigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import { getCategories, getHealthConditions } from "./services/recipeService";
import RecipesPage from "./pages/RecipesPage";
import SearchResultsPage from "./pages/SearchResultsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import RecipeDetailPage from "./pages/RecipeDetailPage";
import CreateRecipePage from "./pages/CreateRecipePage";
import SavedRecipesPage from "./pages/SavedRecipesPage";



function App() {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [focusSearch, setFocusSearch] = useState(false);
  const [categories, setCategories] = useState([]);
  const [healthConditions, setHealthConditions] = useState([]);

  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('cameats_token');
    const savedUser = localStorage.getItem('cameats_user');
    if(token && savedUser){
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const fetchCategories = async () => {
    try{
      const data = await getCategories();
      setCategories(data);
    }catch(error){
      console.log("Failed to load categories", error);
    }
  }
  useEffect(() => {
    fetchCategories();
  }, []);


  const fetchHealthConditions = async () => {
    try{
      const data = await getHealthConditions();
      setHealthConditions(data);
    }catch(error){
      console.log("Failed to load categories", error);
    }
  }
  useEffect(() =>{
    fetchHealthConditions();
  }, []);


  function handleLoginSuccess(user, token){
    localStorage.setItem('cameats_token', token);
    localStorage.setItem('cameats_user', JSON.stringify(user));
    setCurrentUser(user);
  }
  function handleLogout(){
    localStorage.removeItem('cameats_token');
    localStorage.removeItem('cameats_user');
    setCurrentUser(null);
    navigate('/')
  }

  useEffect(() => {
    window.__cameats_logout = handleLogout
  }, [handleLogout])

  function openOverlay(){
    setIsOverlayOpen(true)
    document.body.style.overflow = 'hidden'
  }

  function openOverlayWithSearch(){
    setIsOverlayOpen(true)
    setFocusSearch(true)
    document.body.style.overflow = 'hidden'
  }

  function closeOverlay() {
    setIsOverlayOpen(false)
    setFocusSearch(false)
    document.body.style.overflow = ''
  }


  return (
    <div className="app-wrapper">
        <MenuOverlay
          isOpen={isOverlayOpen}
          focusSearch={focusSearch}
          onClose={closeOverlay}
          categories={categories}
          healthConditions = {healthConditions}
          currentUser={currentUser}
          onLogout={handleLogout}
        />
        <div 
          className={`backdrop ${isOverlayOpen ? 'backdrop--open' : ''}`}
          onClick={closeOverlay}
        />
        <Navbar
          onMenuClick={openOverlay}
          onSearchClick={openOverlayWithSearch} 
          currentUser={currentUser}
        />

        <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage categories={categories}/>}/>
              <Route path="/recipes" element={<RecipesPage categories={categories} healthConditions={healthConditions}/>}/>
              <Route  path="/search" element={<SearchResultsPage />}/>
              <Route  path="/forgot-password" element={<ForgotPassword />}/>
              <Route  path="/reset-password" element={<ResetPassword />}/>
              <Route  path="/create-recipe" element={<CreateRecipePage currentUser={currentUser} />}/>
              <Route  path="/recipes/:id" element={<RecipeDetailPage currentUser={currentUser} />}/>
              <Route  path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess}/>}/>
              <Route  path="/register" element={<RegisterPage onLoginSuccess={handleLoginSuccess}/>}/>
              <Route path="saved-recipes" element={<SavedRecipesPage/>}/>
              
            </Routes>
        </main> 
    </div>
    
  )
}

export default App;

=== FILE: \src\index.css ===

/* @tailwind base;
@tailwind components;
@tailwind utilities; */

/* BASE STYLES */

*, *::before, *::after{
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
html{
  font-size: 16px;
  scroll-behavior: smooth;
}
body{
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: #FDF6EC;
  color: #1C1C1C;
  line-height: 1.5;
  overflow-x: hidden;
}

a{
  text-decoration: none;
  color: inherit;
}
button{
  font-family: inherit;
  cursor: pointer;
  border: none;
  background: none;
}
img{
  display: block;
  max-width: 100%;
}
ul, ol{
  list-style: none;
}

/* CSS VARIABLES */

:root{
  --spice: #C75B2A;
  --palmoil: #E8903A;
  --forest: #2D6A4F;
  --cream: #FDF6EC;
  --groundnut: #F2E8D5;
  --charcoal: #1C1C1C;
  --muted: #888888;
  --white: #ffffff;
  --radius-sm: 8px;
  --radius-md: 16px;
  --radius-full: 999px;
  --auth-background: #fdf6ec;

}

/* APP LAYOUT */

.app-wrapper{
  min-height: 100vh;
  background-color: var(--cream);
}
.main-content{
  width: 100%;
}

.backdrop{
  position: fixed;
  inset: 0;
  background-color: rgba(28, 28, 28, 0.5);
  z-index: 90;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;

}
.backdrop--open{
  opacity: 1;
  pointer-events: all;
}

=== FILE: \src\main.jsx ===


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
{
  "name": "blobstorage-test",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --port 5000",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "axios": "^1.13.6",
    "react": "^19.2.0",
    "react-dom": "^19.2.0",
    "react-router-dom": "^7.13.1"
  },
  "devDependencies": {
    "@eslint/js": "^9.39.1",
    "@types/react": "^19.2.7",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^5.1.1",
    "autoprefixer": "^10.4.27",
    "eslint": "^9.39.1",
    "eslint-plugin-react-hooks": "^7.0.1",
    "eslint-plugin-react-refresh": "^0.4.24",
    "globals": "^16.5.0",
    "postcss": "^8.5.8",
    "tailwindcss": "^3.4.19",
    "vite": "^7.3.1"
  }
}
