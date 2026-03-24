import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { resetPassword } from '../services/authService'
import './styles/AuthPage.css'

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const email = searchParams.get('email')
  const token = searchParams.get('token')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    if(newPassword !== confirmPassword){
        setError('Passwords do not match')
        return
    }
    if(newPassword.length < 8){
        setError('Password must be at least 6 characters')
        return
    }
    setLoading(true)

    try{
        const data = await resetPassword(email, token, newPassword)
        setMessage(data.message)

        setTimeout(() => {
            navigate('/login', {replace: true})
        }, 2000);
    }catch(err){
        console.log('Full error response:', err.response?.data)
        setError(err.response?.data?.message || 'Failed to reset password.')
    }finally{
        setLoading(false)
    }
  }
  if(!email || !token){

      return (
        <div className='auth-page'>
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo-circle">
                        <i className='fa-solid fa-triangle-exclamation'></i>
                    </div>
                    <h1 className='auth-title'>Invalid link</h1>
                    <p className='auth-subtitle'>This password reset link is invalid or has expired.</p>
                </div>
                <p className='auth-switch'>
                    <Link to="/forgot-password">Request a new link</Link>
                </p>
            </div>
        </div>
      )
  }
  return(
    <div className='auth-page'>
        <div className="auth-card">
            <div className="auth-header">
                <div className="auth-logo-circle">
                    <i className='fa-solid fa-key'></i>
                </div>
                <h1 className="auth-title">Reset password</h1>
                <p className='auth-subtitle'>Enter your new password below</p>
            </div>
            {message && (
                <div className='auth-success'>
                    <i className='fa-solid fa-circle-check'></i>
                    {message} Redirecting to sign in...
                </div>
            )}
            {error && (
                <div className='auth-error'>
                    <i className='fa-solid fa-circle-exclamation'></i>
                    {error}
                </div>
            )}
            {!message && (
                <form onSubmit={handleSubmit} className=''>
                    <div className='form-field'>
                        <label>New password</label>
                        <div className="input-wrap">
                            <i className='fa-solid fa-lock'></i>
                            <input 
                                type={showPassword ? 'text' : 'password'}
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder='Enter new password'
                                required
                                autoComplete='new-password'
                            />
                            <button
                                type='button'
                                className='input-toggle-btn'
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label='Toggle password visibility'
                            >
                                <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>
                    </div>
                    <div className='form-field'>
                        <label>Confirm new password</label>
                        <div className="input-wrap">
                            <i className='fa-solid fa-lock'></i>
                            <input 
                                type={showPassword ? 'text' : 'password'}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder='Repeat new password'
                                required
                            />
                            {confirmPassword && newPassword == confirmPassword && (
                                <i className='fa-solid fa-circle-check input-check-icon'></i>
                            )}
                            <button
                                type='button'
                                className='input-toggle-btn'
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label='Toggle password visibility'
                            >
                                <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </button>
                        </div>
                    </div>
                    <button
                        type='submit'
                        className='auth-submit-btn'
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <i className='fa-solid fa-spinner fa-spin'></i>
                                Resetting...
                            </>
                        ) : 'Reset password'}
                    </button>
                </form>
            )}
            <p className='auth-switch'>
                Remember your password? {' '}
                <Link to="/login">Sign in</Link>
            </p>
        </div>
    </div>
  )
}

export default ResetPassword
