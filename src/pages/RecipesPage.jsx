import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { getRecipes } from '../services/recipeService';
import './styles/RecipesPage.css'

const RecipesPage = ({categories}) => {
    const [searchParams] = useSearchParams();
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const categoryId = searchParams.get('categoryId');
    const sort = searchParams.get('sort');

    const activeCategory = categories.find((cat) => cat.id === parseInt(categoryId));

    const pageTitle = activeCategory
    ? activeCategory.name 
    : sort === 'latest'
    ? 'Latest recipes'
    : sort === 'trending'
    ? 'Trending this week'
    : 'All recipes'

    useEffect(() => {
        const fetchRecipes = async () => {
            setLoading(true);
            setError('');
            try{
                const data = await getRecipes(categoryId, sort)
                setRecipes(data);
            }catch{
                setError('Failed to load recipes');
            }finally{
                setLoading(false);
            }
        }
        fetchRecipes();
    }, [categoryId, sort]);

    function handleCardClick(id){
        navigate(`/recipes/${id}`);
    }
  return (
    <div className='recipes-page'>
        <div className='recipes-page-header'>
            <h1 className='recipes-page-title'>{pageTitle}</h1>
            {!loading && (
                <p>{recipes.length} recipes</p>
            )}
        </div>
        {loading && (
            <div className='recipes-loading'>
                <p>Loading recipes...</p>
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
                            <img src={recipe.imageUrl} alt={recipe.name} />
                        </div>
                        <div className="card-body">
                            <h3>{recipe.name}</h3>
                            <div className="card-meta">
                                {recipe.averageRating > 0 && <span className='card-rating'>★ {recipe.averageRating}</span>}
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

export default RecipesPage
