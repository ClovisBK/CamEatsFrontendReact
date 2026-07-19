import React, { useEffect, useRef, useState } from 'react'
import { getProfile, updateProfile } from '../services/authService'
import './styles/ProfilePage.css'

const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say']

export default function ProfilePage() {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [editing, setEditing] = useState(false)
    const [form, setForm] = useState(null)
    const [saving, setSaving] = useState(false)
    const [saveError, setSaveError] = useState('')

    const [photoUploading, setPhotoUploading] = useState(false)
    const [photoError, setPhotoError] = useState('')
    const fileInputRef = useRef(null)

    useEffect(() => {
        loadProfile()
    }, [])

    async function loadProfile() {
        setLoading(true)
        setError('')
        try {
            const data = await getProfile()
            setProfile(data)
        } catch {
            setError('Failed to load your profile')
        } finally {
            setLoading(false)
        }
    }

    function openEditForm() {
        setForm({
            firstName: profile.firstName || '',
            lastName: profile.lastName || '',
            bio: profile.bio || '',
            dateOfBirth: profile.dateOfBirth ? profile.dateOfBirth.split('T')[0] : '',
            gender: profile.gender || '',
            location: profile.location || '',
            phone: profile.phone || '',
        })
        setSaveError('')
        setEditing(true)
    }

    function cancelEdit() {
        setEditing(false)
        setForm(null)
        setSaveError('')
    }

    function handleFormChange(e) {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    async function handleSaveProfile() {
        setSaveError('')
        if (!form.firstName.trim() || !form.lastName.trim()) {
            setSaveError('First and last name are required.')
            return
        }
        setSaving(true)
        try {
            const fd = new FormData()
            fd.append('FirstName', form.firstName.trim())
            fd.append('LastName', form.lastName.trim())
            fd.append('Bio', form.bio || '')
            fd.append('DateOfBirth', form.dateOfBirth || '')
            fd.append('Gender', form.gender || '')
            fd.append('Location', form.location || '')
            fd.append('Phone', form.phone || '')

            await updateProfile(fd)
            await loadProfile()
            setEditing(false)
            setForm(null)
        } catch (err) {
            setSaveError(err.response?.data?.message || 'Failed to save changes. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    function handlePhotoClick() {
        fileInputRef.current?.click()
    }

    async function handlePhotoChange(e) {
        const file = e.target.files[0]
        if (!file) return

        setPhotoError('')
        setPhotoUploading(true)
        try {
            const fd = new FormData()
            // Send current values so nothing else gets blanked out server-side
            fd.append('FirstName', profile.firstName || '')
            fd.append('LastName', profile.lastName || '')
            fd.append('Bio', profile.bio || '')
            fd.append('DateOfBirth', profile.dateOfBirth ? profile.dateOfBirth.split('T')[0] : '')
            fd.append('Gender', profile.gender || '')
            fd.append('Location', profile.location || '')
            fd.append('Phone', profile.phone || '')
            fd.append('ProfilePictureFile', file)

            await updateProfile(fd)
            await loadProfile()
        } catch {
            setPhotoError('Failed to update photo. Please try again.')
        } finally {
            setPhotoUploading(false)
            e.target.value = ''
        }
    }

    if (loading) {
        return (
            <div className="profile-page">
                <p className="profile-loading">Loading your profile…</p>
            </div>
        )
    }

    if (error || !profile) {
        return (
            <div className="profile-page">
                <p className="profile-error">{error || 'Profile not found'}</p>
            </div>
        )
    }

    return (
        <div className="profile-page">
            <div className="profile-header">
                <div className="profile-avatar-wrap">
                    <div className="profile-avatar">
                        {profile.profilePictureUrl ? (
                            <img src={profile.profilePictureUrl} alt={profile.firstName} />
                        ) : (
                            <span>{profile.firstName?.charAt(0).toUpperCase()}</span>
                        )}
                    </div>
                    <button
                        className="profile-avatar-edit-btn"
                        onClick={handlePhotoClick}
                        disabled={photoUploading}
                        aria-label="Change profile picture"
                    >
                        {photoUploading
                            ? <i className="fa-solid fa-spinner fa-spin"></i>
                            : <i className="fa-solid fa-pen"></i>}
                    </button>
                    <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handlePhotoChange}
                        style={{ display: 'none' }}
                    />
                </div>

                <h1 className="profile-name">{profile.firstName} {profile.lastName}</h1>
                <p className="profile-email">{profile.email}</p>
                {photoError && <p className="profile-photo-error">{photoError}</p>}
            </div>

            {profile.isContributor && profile.stats && (
                <div className="profile-stats">
                    <div className="profile-stat">
                        <span className="profile-stat-value">{profile.stats.recipeCount}</span>
                        <span className="profile-stat-label">Recipes</span>
                    </div>
                    <div className="profile-stat">
                        <span className="profile-stat-value">{profile.stats.totalLikesReceived}</span>
                        <span className="profile-stat-label">Likes received</span>
                    </div>
                </div>
            )}

            {!editing && (
                <div className="profile-info">
                    <ProfileInfoRow icon="fa-regular fa-note-sticky" label="Bio" value={profile.bio} />
                    <ProfileInfoRow icon="fa-regular fa-calendar" label="Date of birth"
                        value={profile.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString('en-US', {
                            year: 'numeric', month: 'long', day: 'numeric'
                        }) : null} />
                    <ProfileInfoRow icon="fa-solid fa-venus-mars" label="Gender" value={profile.gender} />
                    <ProfileInfoRow icon="fa-solid fa-location-dot" label="Location" value={profile.location} />
                    <ProfileInfoRow icon="fa-solid fa-phone" label="Phone" value={profile.phone} />
                    <ProfileInfoRow icon="fa-regular fa-clock" label="Joined"
                        value={new Date(profile.joinedDate).toLocaleDateString('en-US', {
                            year: 'numeric', month: 'long', day: 'numeric'
                        })} />

                    <button className="profile-edit-btn" onClick={openEditForm}>
                        <i className="fa-solid fa-pen"></i> Edit Profile
                    </button>
                </div>
            )}

            {editing && (
                <div className="profile-edit-form">
                    <h2 className="profile-edit-title">Edit Profile</h2>

                    {saveError && (
                        <div className="profile-form-error">
                            <i className="fa-solid fa-circle-exclamation"></i> {saveError}
                        </div>
                    )}

                    <div className="form-field">
                        <label>First name <span className="profile-req">*</span></label>
                        <div className="input-wrap">
                            <i className="fa-regular fa-user"></i>
                            <input name="firstName" value={form.firstName} onChange={handleFormChange} />
                        </div>
                    </div>

                    <div className="form-field">
                        <label>Last name <span className="profile-req">*</span></label>
                        <div className="input-wrap">
                            <i className="fa-regular fa-user"></i>
                            <input name="lastName" value={form.lastName} onChange={handleFormChange} />
                        </div>
                    </div>

                    <div className="form-field">
                        <label>Bio</label>
                        <textarea
                            className="profile-textarea"
                            name="bio"
                            value={form.bio}
                            onChange={handleFormChange}
                            placeholder="Tell others a bit about yourself…"
                            rows={3}
                        />
                    </div>

                    <div className="form-field">
                        <label>Date of birth</label>
                        <div className="input-wrap">
                            <i className="fa-regular fa-calendar"></i>
                            <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleFormChange} />
                        </div>
                    </div>

                    <div className="form-field">
                        <label>Gender</label>
                        <div className="input-wrap">
                            <i className="fa-solid fa-venus-mars"></i>
                            <select name="gender" value={form.gender} onChange={handleFormChange} className="profile-select">
                                <option value="">Select gender</option>
                                {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="form-field">
                        <label>Location</label>
                        <div className="input-wrap">
                            <i className="fa-solid fa-location-dot"></i>
                            <input name="location" value={form.location} onChange={handleFormChange} placeholder="e.g. Yaoundé" />
                        </div>
                    </div>

                    <div className="form-field">
                        <label>Phone</label>
                        <div className="input-wrap">
                            <i className="fa-solid fa-phone"></i>
                            <input name="phone" value={form.phone} onChange={handleFormChange} placeholder="e.g. 6XX XXX XXX" />
                        </div>
                    </div>

                    <div className="profile-edit-actions">
                        <button className="profile-cancel-btn" onClick={cancelEdit} disabled={saving}>
                            Cancel
                        </button>
                        <button className="profile-save-btn" onClick={handleSaveProfile} disabled={saving}>
                            {saving ? (
                                <><i className="fa-solid fa-spinner fa-spin"></i> Saving…</>
                            ) : 'Save changes'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

function ProfileInfoRow({ icon, label, value }) {
    return (
        <div className="profile-info-row">
            <span className="profile-info-icon"><i className={icon}></i></span>
            <div className="profile-info-text">
                <span className="profile-info-label">{label}</span>
                <span className="profile-info-value">{value || '—'}</span>
            </div>
        </div>
    )
}