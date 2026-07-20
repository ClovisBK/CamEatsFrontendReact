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
import EditRecipePage from "./pages/EditRecipePage";
import MyRecipesPage from './pages/MyRecipesPage'
import ProfilePage from "./pages/ProfilePage";
import CreatorProfilePage from "./pages/CreatorProfilePage";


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
              <Route path="recipes/:id/edit" element={<EditRecipePage currentUser={currentUser}/>}/>
              <Route  path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess}/>}/>
              <Route  path="/register" element={<RegisterPage onLoginSuccess={handleLoginSuccess}/>}/>
              <Route path="saved-recipes" element={<SavedRecipesPage/>}/>
              <Route path="/my-recipes" element={<MyRecipesPage/>}/>
              <Route path="/profile" element={<ProfilePage/>}/>
              <Route path="/creator/:id" element={<CreatorProfilePage/>} />
              
            </Routes>
        </main> 
    </div>
    
  )
}

export default App;