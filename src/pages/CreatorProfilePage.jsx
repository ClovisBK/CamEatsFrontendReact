import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPublicProfile, getRecipesByUser } from '../services/recipeService'
import './styles/CreatorProfilePage.css'

export default function CreatorProfilePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')

    Promise.all([getPublicProfile(id), getRecipesByUser(id)])
      .then(([profileData, recipesData]) => {
        if (cancelled) return
        setProfile(profileData)
        setRecipes(recipesData)
      })
      .catch(() => { if (!cancelled) setError('Could not load this profile.') })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }, [id])

  if (loading) return <div className="creator-state">Loading profile…</div>
  if (error) return <div className="creator-state creator-state--error">{error}</div>
  if (!profile) return null

  return (
    <div className="creator-page">
      <div className="creator-header">
        <div className="creator-avatar">
          {profile.profilePictureUrl
            ? <img src={profile.profilePictureUrl} alt={profile.firstName} />
            : <span>{profile.firstName?.charAt(0).toUpperCase()}</span>
          }
        </div>
        <h1 className="creator-name">{profile.firstName} {profile.lastName}</h1>
        {profile.bio && <p className="creator-bio">{profile.bio}</p>}

        <div className="creator-meta">
          {profile.location && (
            <span><i className="fa-solid fa-location-dot"></i> {profile.location}</span>
          )}
          {profile.phone && (
            <span><i className="fa-solid fa-phone"></i> {profile.phone}</span>
          )}
          <span><i className="fa-regular fa-envelope"></i> {profile.email}</span>
        </div>

        <p className="creator-joined">
          Joined {new Date(profile.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
          {' · '}{profile.recipeCount} {profile.recipeCount === 1 ? 'recipe' : 'recipes'}
        </p>
      </div>

      <hr className="creator-divider" />

      <section className="creator-recipes">
        <h2>Recipes by {profile.firstName}</h2>
        {recipes.length === 0 ? (
          <p className="creator-empty">No recipes shared yet.</p>
        ) : (
          <div className="creator-recipes-grid">
            {recipes.map(r => (
              <div key={r.id} className="recipe-card" onClick={() => navigate(`/recipes/${r.id}`)}>
                {r.imageUrl
                  ? <img src={r.imageUrl} alt={r.name} className="card-image" />
                  : <div className="no-image-placeholder">No image</div>
                }
                <div className="card-body">
                  <h3>{r.name}</h3>
                  {r.categoryName && <span className="card-tag">{r.categoryName}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}