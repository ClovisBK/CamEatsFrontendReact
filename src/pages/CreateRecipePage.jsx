import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCategories, getIngredients, getUnits, createRecipe } from '../services/recipeService'
import './styles/CreateRecipePage.css'


// Steps for the progress bar

const STEPS = [
  { id: 1, label: 'Basic Info'   },
  { id: 2, label: 'Ingredients' },
  { id: 3, label: 'Instructions'},
  { id: 4, label: 'Media'       },
  { id: 5, label: 'Review'      },
]

const REGIONS = [
  'Centre', 'Littoral', 'Northwest', 'Southwest', 'Adamawa',
  'East', 'Far-North', 'North', 'West', 'South',
]

// Draft logic

const DRAFT_KEY = 'cameats_draft_recipe_v1'


const newIngredientRow = () => ({
  rowId: crypto.randomUUID(),
  ingredientId: '',
  ingredientName: '',
  quantity: '',
  unitId: '',
  notes: '',
})

const newInstructionRow = () => ({
  rowId: crypto.randomUUID(),
  actualInstruction: '',
  estimatedMinutes: '',
})
// convert base64 data URL back into a real file
async function dataUrlToFile(dataUrl, filename) {
  const res = await fetch(dataUrl)
  const blob = await res.blob()
  return new File([blob], filename, {type: blob.type})
}


export default function CreateRecipePage({ currentUser }) {
  const navigate = useNavigate()

  // Current step
  const [currentStep, setCurrentStep] = useState(1)
  const [highestStep, setHighestStep] = useState(1)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  // ── Data from backend ──
  const [categories, setCategories] = useState([])
  const [allIngredients, setAllIngredients] = useState([])
  const [units, setUnits] = useState([])

  // Step 1
  const [basicInfo, setBasicInfo] = useState({
    name: '',
    description: '',
    categoryId: '',
    regionOfOrigin: '',
    prepTimeMinutes: '',
    cookTimeMinutes: '',
    servings: '',
  })

  // Step 2
  const [ingredients, setIngredients] = useState([newIngredientRow()])

  
  const [searchQueries, setSearchQueries] = useState({})
  const [openDropdownId, setOpenDropdownId] = useState(null)
  const dropdownRef = useRef(null)

  // Step 3
  const [instructions, setInstructions] = useState([newInstructionRow()])

  // Step 4
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [videoFile, setVideoFile] = useState(null)

  // Track whether a saved draft was found on mount
  const [draftFound, setDraftFound] = useState(false)
  const [draftPromtDismissed, setDraftPromtDismissed] = useState(false)
  const hasHydrated = useRef(false) 



  // On mount, check localStorage for a saved draft. We don't apply it yet.

  useEffect(() => {
    const saved = localStorage.getItem(DRAFT_KEY)
    if(saved){
      try{
        const parsed = JSON.parse(saved)

        const hasContent = parsed?.basicInfo?.name?.trim() ||
        parsed?.ingredients?.some(r => r.ingredientName) ||
        parsed?.instructions?.some(r => r.actualInstruction?.trim())
        if(hasContent) setDraftFound(true)
      }catch{
          localStorage.removeItem(DRAFT_KEY)
      }
    }
    hasHydrated.current = true
  }, [])


  const saveTimeout = useRef(null)
  useEffect(() => {
    if(!hasHydrated.current) return
    if(success) return
    if(draftFound && !draftPromtDismissed) return

    clearTimeout(saveTimeout.current)
    saveTimeout.current = setTimeout(() => {
      const draft = {
        currentStep,
        highestStep,
        basicInfo,
        ingredients,
        instructions,
        imagePreview,
        savedAt: new Date().toISOString(),
      }
      try{
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
      }catch{
        //fails silently
      }
    }, 400);

    return () => clearTimeout(saveTimeout.current)
  }, [currentStep, highestStep, basicInfo, ingredients, instructions, imagePreview, success, draftFound, draftPromtDismissed])


  // Called the user calls Resume

  const resmeDraft = async() =>{
    const saved = localStorage.getItem(DRAFT_KEY)
    if(!saved) return 
    const draft = JSON.parse(saved)

    const restoredIngredients = draft.ingredients?.length ? draft.ingredients : [newIngredientRow()]

    setBasicInfo(draft.basicInfo || basicInfo)
    setIngredients(restoredIngredients)

    const restoredSearchQueries = {}
      restoredIngredients.forEach(row => {
        if(row.ingredientName) restoredSearchQueries[row.rowId] = row.ingredientName
      })
      setSearchQueries(restoredSearchQueries)
    
    setInstructions(draft.instructions?.length ? draft.instructions : [newInstructionRow()])
    setCurrentStep(draft.currentStep || 1)
    setHighestStep(draft.highestStep || 1)

    if(draft.imagePreview){
      setImagePreview(draft.imagePreview)

      const file = await dataUrlToFile(draft.imagePreview, 'cover-photo.jpg')
      setImageFile(file)
    }
    setDraftPromtDismissed(true)
  }

  const discardDraft = () => {
    localStorage.removeItem(DRAFT_KEY)
    setDraftFound(false)
    setDraftPromtDismissed(true)
  }
  // Fetch dropdown data on mount 

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {})
    getIngredients().then(setAllIngredients).catch(() => {})
    getUnits().then(setUnits).catch(() => {})
  }, [])

  // Close ingredient dropdown clicking outside

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdownId(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Step 1 handlers 

    const handleBasicInfoChange = (e) => {
      const {name, value} = e.target
      setBasicInfo(prev => ({...prev, [name]: value}))
    }

  // Step 2 handlers

  const addIngredientRow = () =>
    setIngredients(prev => [...prev, newIngredientRow()])

  const removeIngredientRow = (rowId) =>
    setIngredients(prev => prev.filter(r => r.rowId !== rowId))

  const updateIngredientRow = (rowId, field, value) =>
    setIngredients(prev =>
      prev.map(r => r.rowId === rowId ? { ...r, [field]: value } : r)
    )

  // user Searches ingredient
  const handleIngredientSearch = (rowId, value) => {
    setSearchQueries(prev => ({ ...prev, [rowId]: value }))
    updateIngredientRow(rowId, 'ingredientId', '')
    updateIngredientRow(rowId, 'ingredientName', '')
    setOpenDropdownId(rowId)
  }

  // user clicks an option
  const selectIngredient = (rowId, ingredient) => {
    updateIngredientRow(rowId, 'ingredientId', ingredient.id)
    updateIngredientRow(rowId, 'ingredientName', ingredient.name)
    setSearchQueries(prev => ({ ...prev, [rowId]: ingredient.name }))
    setOpenDropdownId(null)
  }

  
  const getFilteredIngredients = (rowId) => {
    const query = (searchQueries[rowId] || '').toLowerCase().trim()
    if (!query) return allIngredients.slice(0, 100)
    return allIngredients
      .filter(i => i.name.toLowerCase().includes(query))
      .slice(0, 50)
  }

  // Step 3 handlers

  const addInstructionRow = () =>
    setInstructions(prev => [...prev, newInstructionRow()])

  const removeInstructionRow = (rowId) =>
    setInstructions(prev => prev.filter(r => r.rowId !== rowId))

  const updateInstructionRow = (rowId, field, value) =>
    setInstructions(prev =>
      prev.map(r => r.rowId === rowId ? { ...r, [field]: value } : r)
    )

  // Step 4 handlers 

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

  // Navigation

  // Jump directly to a step (used by progress circles and Edit buttons)
  const goToStep = (stepNumber) => {
    setError('')
    setCurrentStep(stepNumber)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleContinue = () => {
    if (!validateCurrentStep()) return
    const next = currentStep + 1
    setCurrentStep(next)
    if (next > highestStep) setHighestStep(next)
    setError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    setError('')
    setCurrentStep(prev => prev - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Validation

  const validateCurrentStep = () => {
    setError('')

    if (currentStep === 1) {
      if (!basicInfo.name.trim())
        return fail('Recipe name is required.')
      if (!basicInfo.categoryId)
        return fail('Please select a category.')
      if (!basicInfo.servings || Number(basicInfo.servings) < 1)
        return fail('Servings must be at least 1.')
      return true
    }

    if (currentStep === 2) {
      for (const row of ingredients) {
        if (!row.ingredientId)
          return fail('Please select an ingredient for every row.')
        if (!row.quantity || Number(row.quantity) <= 0)
          return fail('Quantity must be greater than 0 for every ingredient.')
        if (!row.unitId)
          return fail('Please select a unit for every ingredient.')
      }
      return true
    }

    if (currentStep === 3) {
      for (let i = 0; i < instructions.length; i++) {
        if (!instructions[i].actualInstruction.trim())
          return fail(`Step ${i + 1} instruction cannot be empty.`)
      }
      return true
    }

    return true
  }

  const fail = (message) => {
    setError(message)
    return false
  }

  // Submit 

  const handleSubmit = async () => {
    setError('')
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
            ingredientId: Number(row.ingredientId),
            quantity: Number(row.quantity),
            unitId: Number(row.unitId),
            notes: row.notes || ''
          }))
        })

        instructions.forEach((row, index) => {
          fd.append('RecipeInstruction', JSON.stringify({
            stepNumber: index + 1,
            actualInstruction: row.actualInstruction.trim(),
            estimatedMinutes: row.estimatedMinutes ? Number(row.estimatedMinutes):null,
          }))
        })

      await createRecipe(fd)

      // Clear the saved draft now that it's been published
      localStorage.removeItem(DRAFT_KEY)
      setSuccess(true)
      setTimeout(() => navigate('/recipes'), 2000)

    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleSaveAndExit = () => {
    clearTimeout(saveTimeout.current)
    try{
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        currentStep, highestStep, basicInfo, ingredients, instructions, imagePreview,
        savedAt: new Date().toISOString(),
      }))
    }catch{

    }
    navigate('/recipes')
  }

  if (success) {
    return (
      <div className="crp-gate crp-gate--success">
        <div className="crp-gate__icon crp-gate__icon--success">
          <i className="fa-solid fa-circle-check"></i>
        </div>
        <h2 className="crp-gate__title">Recipe submitted!</h2>
        <p className="crp-gate__sub">Thank you for preserving Cameroonian heritage. Redirecting…</p>
      </div>
    )
  }


  return (
    <div className="crp-page">
      <div className="crp-container">
 {/* logic for resuming an already started recipe  */}
        {draftFound && !draftPromtDismissed && (
          <div className='crp-draft-banner'>
            <i className='fa-solid fa-clock-rotate-left'></i>
            <span>You have an unfinished recipe. Would you like to continue where you left off?</span>
            <div className='crp-draft-banner__actions'>
                <button className='crp-btn crp-btn--secondary' onClick={discardDraft}>
                    Start over
                </button>
                <button className='crp-btn crp-btn--primary' onClick={resmeDraft}>
                  Resume
                </button>
            </div>
          </div>
        )}

        <div className="crp-header">
          <div className="crp-header__icon">
            <i className="fa-solid fa-bowl-food"></i>
          </div>
          <div>
            <h1 className="crp-header__title">Share a Recipe</h1>
            <p className="crp-header__subtitle">Preserve a piece of Cameroonian heritage</p>
          </div>
        </div>

        
        <div className="crp-progress">
          {STEPS.map(step => {
            const isDone    = currentStep > step.id
            const isActive  = currentStep === step.id
            const isVisited = step.id <= highestStep
            return (
              <div
                key={step.id}
                className={`crp-progress__step
                  ${isActive  ? 'crp-progress__step--active'  : ''}
                  ${isDone    ? 'crp-progress__step--done'    : ''}
                  ${isVisited ? 'crp-progress__step--visited' : ''}
                `}
                onClick={() => isVisited ? goToStep(step.id) : null}
              >
                <div className="crp-progress__circle">
                  {isDone ? <i className="fa-solid fa-check"></i> : step.id}
                </div>
                <span className="crp-progress__label">{step.label}</span>
              </div>
            )
          })}
        </div>

        
        {error && (
          <div className="crp-error">
            <i className="fa-solid fa-circle-exclamation"></i>
            <span>{error}</span>
          </div>
        )}

        {/* step 1 */}
        {currentStep === 1 && (
          <div className="crp-card">
            <h2 className="crp-card__title">Basic Information</h2>

            <div className="form-field">
              <label>Recipe name <span className="crp-req">*</span></label>
              <div className="input-wrap">
                <i className="fa-solid fa-utensils"></i>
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

        {/* Step 2 */}
        {currentStep === 2 && (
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
                        value={searchQueries[row.rowId] || ''}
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

                  <div className="crp-row-2  qty-unit">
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
                    <div className="form-field">
                      <label>Quantity <span className="crp-req">*</span></label>
                      <div className="input-wrap">
                        <input type="number" value={row.quantity}
                          onChange={e => updateIngredientRow(row.rowId, 'quantity', e.target.value)}
                          placeholder="e.g. 2" min="0" step="any" />
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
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

        {/* Step 3 */}
        {currentStep === 3 && (
          <div className="crp-card">
            <h2 className="crp-card__title">Cooking Instructions</h2>
            <p className="crp-card__hint">Describe each step. Estimated time per step is optional.</p>

            <div className="crp-stack">
              {instructions.map((row, index) => (
                <div key={row.rowId} className="crp-ins-row">

                  <div className="crp-ins-row__header">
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
                    <textarea className="crp-textarea"
                      value={row.actualInstruction}
                      onChange={e => updateInstructionRow(row.rowId, 'actualInstruction', e.target.value)}
                      placeholder={`Describe step ${index + 1}…`}
                      rows={3} />
                  </div>

                  <div className="form-field">
                    <label>Estimated time <span className="crp-opt">(optional)</span></label>
                    <div className="input-wrap">
                      <i className="fa-regular fa-clock"></i>
                      <input type="number" value={row.estimatedMinutes}
                        onChange={e => updateInstructionRow(row.rowId, 'estimatedMinutes', e.target.value)}
                        placeholder="Minutes for this step" min="0" />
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

        {/* Step 4 */}
        {currentStep === 4 && (
          <div className="crp-card">
            <h2 className="crp-card__title">Media</h2>
            <p className="crp-card__hint">A cover photo helps your recipe stand out. Both fields are optional.</p>

            <div className="form-field">
              <label>Cover photo <span className="crp-opt">(optional)</span></label>
              {imagePreview ? (
                <div className="crp-img-preview">
                  <img src={imagePreview} alt="Cover preview" />
                  <button className="crp-img-remove" onClick={removeImage}>
                    <i className="fa-solid fa-xmark"></i> Remove
                  </button>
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
                  {videoFile ? videoFile.name : 'Tap to upload a video'}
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

        {/* Step 5 */}
        {currentStep === 5 && (
          <div className="crp-card">
            <h2 className="crp-card__title">Review your recipe</h2>
            <p className="crp-card__hint">Check everything below. Use Edit to go back and make changes.</p>

            
            <ReviewSection title="Basic Information" onEdit={() => goToStep(1)}>
              <div className="crp-review-grid">
                <ReviewItem label="Name"        value={basicInfo.name} />
                <ReviewItem label="Description" value={basicInfo.description || '—'} />
                <ReviewItem label="Category"
                  value={categories.find(c => String(c.id) === String(basicInfo.categoryId))?.name || '—'} />
                <ReviewItem label="Region"      value={basicInfo.regionOfOrigin || '—'} />
                <ReviewItem label="Prep time"
                  value={basicInfo.prepTimeMinutes ? `${basicInfo.prepTimeMinutes} min` : '—'} />
                <ReviewItem label="Cook time"
                  value={basicInfo.cookTimeMinutes ? `${basicInfo.cookTimeMinutes} min` : '—'} />
                <ReviewItem label="Servings"    value={basicInfo.servings} />
              </div>
            </ReviewSection>

            
            <ReviewSection title="Ingredients" onEdit={() => goToStep(2)}>
              {ingredients.map((row, index) => {
                const unitName = units.find(u => String(u.id) === String(row.unitId))?.name || ''
                return (
                  <div key={row.rowId} className="crp-review-row">
                    <span className="crp-badge">#{index + 1}</span>
                    <span className="crp-review-row__name">{row.ingredientName}</span>
                    <span className="crp-review-row__qty">{row.quantity} {unitName}</span>
                    {row.notes && (
                      <span className="crp-review-row__note">— {row.notes}</span>
                    )}
                  </div>
                )
              })}
            </ReviewSection>

            
            <ReviewSection title="Instructions" onEdit={() => goToStep(3)}>
              {instructions.map((row, index) => (
                <div key={row.rowId} className="crp-review-ins">
                  <span className="crp-badge">Step {index + 1}</span>
                  <p className="crp-review-ins__text">{row.actualInstruction}</p>
                  {row.estimatedMinutes && (
                    <p className="crp-review-ins__time">{row.estimatedMinutes} min</p>
                  )}
                </div>
              ))}
            </ReviewSection>

            <ReviewSection title="Media" onEdit={() => goToStep(4)}>
              {imagePreview
                ? <img src={imagePreview} alt="Cover" className="crp-review-img" />
                : <p className="crp-review-empty">No cover photo added</p>
              }
              {videoFile
                ? <p className="crp-review-file">{videoFile.name}</p>
                : <p className="crp-review-empty">No video added</p>
              }
            </ReviewSection>
          </div>
        )}

        
        <div className="crp-nav">
          {currentStep > 1 && (
            <button className="crp-btn crp-btn--secondary"
              onClick={handleBack} disabled={submitting}>
              Back
            </button>
          )}

          {/* Explicit save-and-leave action  */}

          <button className='crp-btn crp-btn--ghost' onClick={handleSaveAndExit} disabled={submitting}>
            Save &amp; exit
          </button>
          <div className="crp-nav__spacer" />
          {currentStep < STEPS.length ? (
            <button className="crp-btn crp-btn--primary" onClick={handleContinue}>
              Continue
            </button>
          ) : (
            <button className="crp-btn crp-btn--primary"
              onClick={handleSubmit} disabled={submitting}>
              {submitting
                ? <><i className="fa-solid fa-spinner fa-spin"></i> Submitting…</>
                : 'Submit recipe'
              }
            </button>
          )}
        </div>

      </div>
    </div>
  )
}

// Small reusable sub-components

function ReviewSection({ title, onEdit, children }) {
  return (
    <div className="crp-review-section">
      <div className="crp-review-section__header">
        <h3>{title}</h3>
        <button className="crp-edit-btn" onClick={onEdit}>Edit</button>
      </div>
      <div className="crp-review-section__body">{children}</div>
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
