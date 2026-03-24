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
                                    {recipe.averageRating > 0 && <span className='card-rating'>★ {recipe.averageRating}</span>}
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
