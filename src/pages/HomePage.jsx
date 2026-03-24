import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getRecipes, getCategories } from '../services/recipeService'
import './styles/HomePage.css'

const latestRecicipes = [
    {id: 1,
     name: "Nodle and porish",
     time: "45 min",
     rating: "4.8",
     tag: "Main dish",
     tagType: "orange",
     image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=90"
    },
    {id: 2,
     name: "Eru soup",
     time: "45 min",
     rating: "4.8",
     tag: "Soup",
     tagType: "orange",
     image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=90"
    },
    {id: 3,
     name: "Koki beans",
     time: "45 min",
     rating: "4.8",
     tag: "Main dish",
     tagType: "green",
     image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=90"
    },
    {id: 4,
     name: "Achu soup",
     time: "45 min",
     rating: "4.9",
     tag: "Soup",
     tagType: "orange",
     image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=90"
    },
    {id: 5,
     name: "Nodle",
     time: "45 min",
     rating: "4.8",
     tag: "Beverage",
     tagType: "orange",
     image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=90"
    },
]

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
    const [error, setError] = useState('');
    const navigate = useNavigate();


    const fetchRecipes = async () => {
        try{
            const data = await getRecipes();
            setAllRecipes(data)
        }catch{
            setError("Failed to load products");
        }
    }
    useEffect(() => {
        fetchRecipes();
    }, []);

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
                {latestRecicipes.map((recipe) => (
                    <article
                        key={recipe.id}
                        className='recipe-card scroll-card'
                        onClick={() => handleCardClick(recipe.id)}
                    >
                        <div className="card-image">
                            <img src={recipe.image} alt={recipe.name} />
                        </div>
                        <div className="card-body">
                            <h3>{recipe.name}</h3>
                            <div className="card-meta">
                                <span className='card-rating'>★ {recipe.rating}</span>
                                <span className='card-time'>{recipe.time}</span>
                            </div>
                            <span className={`card-tag ${recipe.tagType}`}>
                                {recipe.tag}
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
                            <span className='trending-rating'>★ {recipe.rating}</span>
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
                            <span className='card-rating'>★ 4.8</span>
                            <span className='card-time'>40 min</span>
                        </div>
                    </div>
                </article>
            ))}
          </div>
      </section>
    </div>
  )
}

export default HomePage
