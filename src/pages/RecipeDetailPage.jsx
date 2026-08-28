import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { addComment, getComments, getRatingDistribution, getRecipeById, submitRating, toggleLike, toggleSaveRecipe } from '../services/recipeService'
import './styles/RecipeDetailPage.css'
import { hasRole } from '../utils/roles'
import { Link } from 'react-router-dom'
import AuthPromptModal from '../components/AuthPromtModal'
import { formatQuantity } from '../utils/formatQuantity'
const RecipeDetailPage = ({currentUser}) => {
    const {id} = useParams()
    const navigate = useNavigate()
    const location = useLocation()

    const[recipe, setRecipe] = useState(null)
    const [distribution, setDistribution] = useState(null)
    const [comments, setComments] = useState([])
    const [loading, setLoading]  = useState(true)
    const [error, setError] = useState('')
    const [shareCopied, setShareCopied] = useState(false)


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
const canEdit = currentUser?.id == recipe?.createdBy?.id && hasRole(currentUser, 'Contributor')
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

    const handleShare = async () => {
        const shareUrl = window.location.href
        const shareData = {
            title: recipe.name,
            text: `Check out this recipe for ${recipe.name} on CamEats`,
            url: shareUrl,
        }
        if(navigator.share){
            try{
                await navigator.share(shareData)
            }catch(err){
                if(err.name != 'AbortError'){
                    console.log('Share failed', err)
                }
            }
            return 
        }
        try{
            await navigator.clipboard.writeText(shareUrl)
            setShareCopied(true)
            setTimeout(() => setShareCopied(false), 2000)
        }catch(err){
            console.log('Copy failed', err)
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
                    <button className='hero-action-btn' aria-label='Share' onClick={handleShare}>
                        <i className='fa-solid fa-share-nodes'></i>
                    </button>
                </div>
                {shareCopied && (
                    <div className='share-toast'>
                        <i className='fa-solid fa-check'></i>Link copied
                    </div>
                )}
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
                        <span className='stat-value rating'>★ {averageRating > 0 ? averageRating.toFixed(1) : 'N/A'}</span>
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
            <div className="contributor" onClick={() => navigate(`/creator/${recipe.createdBy.id}`)} style={{cursor: 'pointer'}}>
                <div className="contributor-avatar">
                    {recipe.createdBy?.imageUrl ? (

                        <img src={recipe?.createdBy.imageUrl} alt="" />
                    ) : (

                       <span>{recipe.createdBy?.name?.charAt(0).toUpperCase()}</span>
                    )}
               
                </div>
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

                {canEdit && (
                    <button
                        className='edit-recipe-btn'
                        onClick={() => navigate(`/recipes/${recipe.id}/edit`)}
                    >
                        <i className='fa-solid fa-pen'></i>
                        Edit
                    </button>
                )}
            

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
                        <li key={ing.id} className='ingredient-item'>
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
                                {formatQuantity(adjustQuantity(ing.quantity), ing.unit)} {formatQuantity(adjustQuantity(ing.quantity), ing.unit) <= 1 ? ing.unit : `${ing.unit}s`}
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
