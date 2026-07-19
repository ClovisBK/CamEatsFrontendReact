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
                                        <span className='card-rating'>★ {recipe.averageRating}</span>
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