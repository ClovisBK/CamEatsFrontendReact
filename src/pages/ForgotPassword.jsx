import React, { useState } from 'react'
import { forgotPassword } from '../services/authService';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(e) {
        e.preventDefault()
        setMessage('')
        setError('')
        setLoading(true)

        try{
            const data = await forgotPassword(email)
            setMessage(data.message)
        }catch(err){
            err.response?.data?.message || 'Something went wrong. Please try again.'
        }finally{
            setLoading(false)
        }
    }
  return (
    <div className='auth-page'>
      <div className="auth-card">
        <div className="auth-header">
            <div className="auth-logo-circle">
                <i className='fa-solid fa-lock'></i>
            </div>
            <h1 className='auth-title'>Forgot password?</h1>
            <p className='auth-subtitle'>Enter your email and we will send you a reset link</p>
        </div>
        {message && (
            <div className='auth-success'>
                <i className='fa-solid fa-circle-check'></i>
                {message}
            </div>
        )}

        {error && (
            <div className='auth-error'>
                <i className='fa-solid fa-circle-exclamation'></i>
                {error}
            </div>
        )}
        {!message && (
            <form onSubmit={handleSubmit} className='auth-form'>
                <div className="form-field">
                    <label>Email address</label>
                    <div className="input-wrap">
                        <i className='fa-regular fa-envelope'></i>
                        <input 
                            type="text" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='your@email.com'
                            required
                            autoComplete='email'
                        />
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
                            Sending link...
                        </>
                    ) : 'Send reset link'}

                </button>
            </form>
        )}
        <p className='auth-switch'>
            Remember your password?{' '}
            <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default ForgotPassword
