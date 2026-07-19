import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyRecipes } from '../services/recipeService'



const MyRecipesPage = () => {
    const [recipes, setRecipes] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        const fetchMyRecipes = async () => {
            setLoading(true)
            setError('')
            try {
                const data = await getMyRecipes()
                setRecipes(data || [])
            } catch (err) {
                setError('Failed to load your recipes')
                console.error(err)
            } finally {
                setLoading(false)
            }
        }
        fetchMyRecipes()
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
                    <span className='skeleton-text skeleton-shimmer' style={{ width: '60px' }}></span>
                </div>
                <span className='card-tag skeleton-text skeleton-shimmer' style={{ width: '80px' }}></span>
            </div>
        </article>
    )

    return (
        <div className='recipes-page'>
            <div className='recipes-page-header'>
                <h1 className='recipes-page-title'>My Recipes</h1>
                {!loading && (
                    <p>{recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'}</p>
                )}
            </div>
            {loading && (
                <div className='recipes-grid'>
                    {[1, 2, 3, 4, 5, 6].map((_, index) => (
                        <SkeletonCard key={index}/>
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
                    <p>You haven't created any recipes yet.</p>
                    <p className='recipes-emtpy-sub'>Share your first Cameroonian dish with the community</p>
                    <button
                        className='btn-primary'
                        onClick={() => navigate('/create-recipe')}
                        style={{marginTop: '16px'}}
                    >
                        Create a recipe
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
                                {recipe.imageUrl ? (
                                    <img src={recipe.imageUrl} alt={recipe.name}/>
                                ): (
                                    <div className='no-image-placeholder'>No image</div>
                                )}
                            </div>
                            <div className='card-body'>
                                <h3>{recipe.name}</h3>
                                <div className='card-meta'>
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

export default MyRecipesPage
