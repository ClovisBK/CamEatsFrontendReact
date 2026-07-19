import React, { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  getCategories, getIngredients, getUnits,
  getRecipeById, updateRecipe
} from '../services/recipeService'
import './styles/CreateRecipePage.css'
import './styles/EditRecipePage.css'

const SECTIONS = [
  { id: 1, label: 'Basic Info' },
  { id: 2, label: 'Ingredients' },
  { id: 3, label: 'Instructions' },
  { id: 4, label: 'Media' },
  { id: 5, label: 'Review' },
]

const REGIONS = [
  'Centre', 'Littoral', 'Northwest', 'Southwest', 'Adamawa',
  'East', 'Far-North', 'North', 'West', 'South',
]

// id: null  -> new row (not yet in DB)
// id: <num> -> existing RecipeIngredient/RecipeInstruction row
const newIngredientRow = () => ({
  rowId: crypto.randomUUID(),
  id: null,
  ingredientId: '',
  ingredientName: '',
  quantity: '',
  unitId: '',
  notes: '',
})

const newInstructionRow = () => ({
  rowId: crypto.randomUUID(),
  id: null,
  actualInstruction: '',
  estimatedMinutes: '',
})

export default function EditRecipePage({ currentUser }) {
  const { id } = useParams()
  const navigate = useNavigate()

  const [currentSection, setCurrentSection] = useState(1)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [notFoundOrForbidden, setNotFoundOrForbidden] = useState(false)

  // ── Data from backend ──
  const [categories, setCategories] = useState([])
  const [allIngredients, setAllIngredients] = useState([])
  const [units, setUnits] = useState([])

  // Section 1
  const [basicInfo, setBasicInfo] = useState({
    name: '',
    description: '',
    categoryId: '',
    regionOfOrigin: '',
    prepTimeMinutes: '',
    cookTimeMinutes: '',
    servings: '',
  })

  // Section 2
  const [ingredients, setIngredients] = useState([])
  const [searchQueries, setSearchQueries] = useState({})
  const [openDropdownId, setOpenDropdownId] = useState(null)
  const dropdownRef = useRef(null)

  // Section 3
  const [instructions, setInstructions] = useState([])

  // Section 4
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [existingImageUrl, setExistingImageUrl] = useState('')
  const [videoFile, setVideoFile] = useState(null)
  const [existingVideoUrl, setExistingVideoUrl] = useState('')

  // ── Load dropdown data + the recipe itself ──
  useEffect(() => {
    getCategories().then(setCategories).catch(() => {})
    getIngredients().then(setAllIngredients).catch(() => {})
    getUnits().then(setUnits).catch(() => {})
  }, [])

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      try {
        const recipe = await getRecipeById(id)

        // Ownership guard — mirrors the backend's own check, just for UX;
        // the backend is still the real authority via 403 on submit.
        if (!currentUser || currentUser.id !== recipe.createdBy?.id) {
          setNotFoundOrForbidden(true)
          return
        }

        setBasicInfo({
          name: recipe.name || '',
          description: recipe.description || '',
          categoryId: recipe.category?.id ?? '',
          regionOfOrigin: recipe.regionOfOrigin || '',
          prepTimeMinutes: recipe.prepTimeMinutes ?? '',
          cookTimeMinutes: recipe.cookTimeMinutes ?? '',
          servings: recipe.servings ?? '',
        })

        setIngredients(
          (recipe.ingredients || []).map(ing => ({
            rowId: crypto.randomUUID(),
            id: ing.id,
            ingredientId: ing.ingredientId,
            ingredientName: ing.ingredientName,
            quantity: ing.quantity,
            unitId: units.find(u => u.name === ing.unit)?.id ?? '',
            notes: ing.notes || '',
          }))
        )

        setInstructions(
          (recipe.instructions || []).map(step => ({
            rowId: crypto.randomUUID(),
            id: step.id,
            actualInstruction: step.instruction,
            estimatedMinutes: step.estimatedMinutes ?? '',
          }))
        )

        setExistingImageUrl(recipe.imageUrl || '')
        setExistingVideoUrl(recipe.videoUrl || '')
      } catch {
        setNotFoundOrForbidden(true)
      } finally {
        setLoading(false)
      }
    }
    // wait until units are loaded so the unitId-by-name lookup above works
    if (units.length > 0) load()
  }, [id, units, currentUser])

  // Close ingredient dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdownId(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // ── Section 1 handlers ──
  const handleBasicInfoChange = (e) => {
    const { name, value } = e.target
    setBasicInfo(prev => ({ ...prev, [name]: value }))
  }

  // ── Section 2 handlers ──
  const addIngredientRow = () =>
    setIngredients(prev => [...prev, newIngredientRow()])

  const removeIngredientRow = (rowId) =>
    setIngredients(prev => prev.filter(r => r.rowId !== rowId))

  const updateIngredientRow = (rowId, field, value) =>
    setIngredients(prev =>
      prev.map(r => r.rowId === rowId ? { ...r, [field]: value } : r)
    )

  const handleIngredientSearch = (rowId, value) => {
    setSearchQueries(prev => ({ ...prev, [rowId]: value }))
    updateIngredientRow(rowId, 'ingredientId', '')
    updateIngredientRow(rowId, 'ingredientName', '')
    setOpenDropdownId(rowId)
  }

  const selectIngredient = (rowId, ingredient) => {
    updateIngredientRow(rowId, 'ingredientId', ingredient.id)
    updateIngredientRow(rowId, 'ingredientName', ingredient.name)
    setSearchQueries(prev => ({ ...prev, [rowId]: ingredient.name }))
    setOpenDropdownId(null)
  }

  const getFilteredIngredients = (rowId) => {
    const query = (searchQueries[rowId] ?? '').toLowerCase().trim()
    if (!query) return allIngredients.slice(0, 100)
    return allIngredients
      .filter(i => i.name.toLowerCase().includes(query))
      .slice(0, 50)
  }

  // Seed the search box text for rows loaded from the server
  const ingredientDisplayValue = (row) =>
    searchQueries[row.rowId] !== undefined
      ? searchQueries[row.rowId]
      : (row.ingredientName || '')

  // ── Section 3 handlers ──
  const addInstructionRow = () =>
    setInstructions(prev => [...prev, newInstructionRow()])

  const removeInstructionRow = (rowId) =>
    setInstructions(prev => prev.filter(r => r.rowId !== rowId))

  const updateInstructionRow = (rowId, field, value) =>
    setInstructions(prev =>
      prev.map(r => r.rowId === rowId ? { ...r, [field]: value } : r)
    )

  // ── Section 4 handlers ──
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

  // ── Navigation (tabs, always clickable — no gating) ──
  const goToSection = (sectionId) => {
    setError('')
    setCurrentSection(sectionId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ── Validation (runs across ALL sections on save, not per-section) ──
  const validateAll = () => {
    if (!basicInfo.name.trim())
      return fail('Recipe name is required.', 1)
    if (!basicInfo.categoryId)
      return fail('Please select a category.', 1)
    if (!basicInfo.servings || Number(basicInfo.servings) < 1)
      return fail('Servings must be at least 1.', 1)

    for (const row of ingredients) {
      if (!row.ingredientId)
        return fail('Please select an ingredient for every row.', 2)
      if (!row.quantity || Number(row.quantity) <= 0)
        return fail('Quantity must be greater than 0 for every ingredient.', 2)
      if (!row.unitId)
        return fail('Please select a unit for every ingredient.', 2)
    }

    for (let i = 0; i < instructions.length; i++) {
      if (!instructions[i].actualInstruction.trim())
        return fail(`Step ${i + 1} instruction cannot be empty.`, 3)
    }

    return true
  }

  const fail = (message, sectionId) => {
    setError(message)
    setCurrentSection(sectionId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return false
  }

  // ── Submit ──
  const handleSubmit = async () => {
    setError('')
    if (!validateAll()) return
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
          id: row.id ?? null,
          ingredientId: Number(row.ingredientId),
          quantity: Number(row.quantity),
          unitId: Number(row.unitId),
          notes: row.notes || ''
        }))
      })

      instructions.forEach((row, index) => {
        fd.append('RecipeInstruction', JSON.stringify({
          id: row.id ?? null,
          stepNumber: index + 1,
          actualInstruction: row.actualInstruction.trim(),
          estimatedMinutes: row.estimatedMinutes ? Number(row.estimatedMinutes) : null,
        }))
      })

      await updateRecipe(id, fd)
      setSuccess(true)
      setTimeout(() => navigate(`/recipes/${id}`), 1500)

    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // ── Render states ──

  if (loading) {
    return (
      <div className="crp-page">
        <p className="erp-loading">Loading recipe…</p>
      </div>
    )
  }

  if (notFoundOrForbidden) {
    return (
      <div className="crp-gate">
        <div className="crp-gate__icon">
          <i className="fa-solid fa-circle-exclamation"></i>
        </div>
        <h2 className="crp-gate__title">Can't edit this recipe</h2>
        <p className="crp-gate__sub">
          Either this recipe doesn't exist, or you don't have permission to edit it.
        </p>
        <button className="crp-submit-btn" onClick={() => navigate('/recipes')}>
          Back to recipes
        </button>
      </div>
    )
  }

  if (success) {
    return (
      <div className="crp-gate crp-gate--success">
        <div className="crp-gate__icon crp-gate__icon--success">
          <i className="fa-solid fa-circle-check"></i>
        </div>
        <h2 className="crp-gate__title">Recipe updated!</h2>
        <p className="crp-gate__sub">Taking you back to the recipe…</p>
      </div>
    )
  }

  return (
    <div className="crp-page erp-page">
      <h1 className="crp-page-title">Edit recipe</h1>

      {/* Tabs — always clickable, no progressive gating */}
      <div className="erp-tabs">
        {SECTIONS.map(s => (
          <button
            key={s.id}
            className={`erp-tab ${currentSection === s.id ? 'erp-tab--active' : ''}`}
            onClick={() => goToSection(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="crp-error">
          <i className="fa-solid fa-circle-exclamation"></i>
          {error}
        </div>
      )}

      {/* Section 1 */}
      {currentSection === 1 && (
        <div className="crp-card">
          <h2 className="crp-card__title">Basic Information</h2>

          <div className="form-field">
            <label>Recipe name <span className="crp-req">*</span></label>
            <div className="input-wrap">
              <i className="fa-solid fa-bowl-rice"></i>
              <input
                name="name"
                value={basicInfo.name}
                onChange={handleBasicInfoChange}
                placeholder="e.g. Ndolé, Eru, Poulet DG"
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
              placeholder="A short description of this dish…"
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

      {/* Section 2 */}
      {currentSection === 2 && (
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
                      value={ingredientDisplayValue(row)}
                      onChange={e => handleIngredientSearch(row.rowId, e.target.value)}
                      onFocus={() => setOpenDropdownId(row.rowId)}
                      placeholder="Search ingredient…"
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

                <div className="crp-row-2 qty-unit">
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

      {/* Section 3 */}
      {currentSection === 3 && (
        <div className="crp-card">
          <h2 className="crp-card__title">Cooking Instructions</h2>
          <p className="crp-card__hint">Describe each step.</p>

          <div className="crp-stack">
            {instructions.map((row, index) => (
              <div key={row.rowId} className="crp-ing-row">
                <div className="crp-ing-row__header">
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
                  <label>Instruction <span className="crp-req">*</span></label>
                  <textarea
                    className="crp-textarea"
                    value={row.actualInstruction}
                    onChange={e => updateInstructionRow(row.rowId, 'actualInstruction', e.target.value)}
                    placeholder="Describe this step…"
                    rows={2}
                  />
                </div>

                <div className="form-field">
                  <label>Estimated time (min) <span className="crp-opt">(optional)</span></label>
                  <div className="input-wrap">
                    <i className="fa-regular fa-clock"></i>
                    <input type="number" value={row.estimatedMinutes}
                      onChange={e => updateInstructionRow(row.rowId, 'estimatedMinutes', e.target.value)}
                      placeholder="e.g. 10" min="0" />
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

      {/* Section 4 */}
      {currentSection === 4 && (
        <div className="crp-card">
          <h2 className="crp-card__title">Media</h2>
          <p className="crp-card__hint">Both fields are optional. Uploading a new file replaces the existing one.</p>

          <div className="form-field">
            <label>Cover photo <span className="crp-opt">(optional)</span></label>
            {imagePreview ? (
              <div className="crp-img-preview">
                <img src={imagePreview} alt="Cover preview" />
                <button className="crp-img-remove" onClick={removeImage}>
                  <i className="fa-solid fa-xmark"></i> Remove
                </button>
              </div>
            ) : existingImageUrl ? (
              <div className="crp-img-preview">
                <img src={existingImageUrl} alt="Current cover" />
                <label className="crp-img-remove erp-replace-label">
                  <i className="fa-solid fa-arrows-rotate"></i> Replace
                  <input type="file" accept="image/*"
                    onChange={handleImageChange} style={{ display: 'none' }} />
                </label>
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
                {videoFile
                  ? videoFile.name
                  : existingVideoUrl
                    ? 'Current video — tap to replace'
                    : 'Tap to upload a video'}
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

      {/* Section 5 */}
      {currentSection === 5 && (
        <div className="crp-card">
          <h2 className="crp-card__title">Review your changes</h2>
          <p className="crp-card__hint">Check everything below, then save.</p>

          <ReviewSection title="Basic Information" onEdit={() => goToSection(1)}>
            <div className="crp-review-grid">
              <ReviewItem label="Name" value={basicInfo.name} />
              <ReviewItem label="Description" value={basicInfo.description || '—'} />
              <ReviewItem label="Category"
                value={categories.find(c => String(c.id) === String(basicInfo.categoryId))?.name || '—'} />
              <ReviewItem label="Region" value={basicInfo.regionOfOrigin || '—'} />
              <ReviewItem label="Prep time"
                value={basicInfo.prepTimeMinutes ? `${basicInfo.prepTimeMinutes} min` : '—'} />
              <ReviewItem label="Cook time"
                value={basicInfo.cookTimeMinutes ? `${basicInfo.cookTimeMinutes} min` : '—'} />
              <ReviewItem label="Servings" value={basicInfo.servings || '—'} />
            </div>
          </ReviewSection>

          <ReviewSection title={`Ingredients (${ingredients.length})`} onEdit={() => goToSection(2)}>
            <ul className="crp-review-list">
              {ingredients.map(row => (
                <li key={row.rowId}>
                  {row.quantity} {units.find(u => String(u.id) === String(row.unitId))?.name || ''} {row.ingredientName}
                  {row.notes ? ` (${row.notes})` : ''}
                </li>
              ))}
            </ul>
          </ReviewSection>

          <ReviewSection title={`Instructions (${instructions.length})`} onEdit={() => goToSection(3)}>
            <ol className="crp-review-list">
              {instructions.map(row => (
                <li key={row.rowId}>{row.actualInstruction}</li>
              ))}
            </ol>
          </ReviewSection>

          <ReviewSection title="Media" onEdit={() => goToSection(4)}>
            <ReviewItem label="Cover photo"
              value={imageFile ? imageFile.name : existingImageUrl ? 'Current photo kept' : 'None'} />
            <ReviewItem label="Video"
              value={videoFile ? videoFile.name : existingVideoUrl ? 'Current video kept' : 'None'} />
          </ReviewSection>
        </div>
      )}

      {/* Persistent save bar — works from any section */}
      <div className="erp-save-bar">
        <button
          className="crp-submit-btn"
          onClick={handleSubmit}
          disabled={submitting}
        >
          {submitting ? (
            <>
              <i className="fa-solid fa-spinner fa-spin"></i> Saving…
            </>
          ) : 'Save changes'}
        </button>
      </div>
    </div>
  )
}

function ReviewSection({ title, onEdit, children }) {
  return (
    <div className="crp-review-section">
      <div className="crp-review-section__header">
        <h3>{title}</h3>
        <button className="crp-review-edit-btn" onClick={onEdit}>
          <i className="fa-solid fa-pen"></i> Edit
        </button>
      </div>
      {children}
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