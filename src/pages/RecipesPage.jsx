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

                // ✅ SAFETY: Always use fallback values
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
    }, [categoryId, sort, healthConditionId]) // ✅ Kept all 3 dependencies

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
            <div ref={bottomRef}/>
            {loadingMore && (
                <p className='recipes-loading-more'>Loading more...</p>
            )}
        </div>
    )
}

export default RecipesPage