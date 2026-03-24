import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { decodeToken, loginUser } from '../services/authService';
import './styles/AuthPage.css'

const LoginPage = ({onLoginSuccess}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/'

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true)

    try{
      const data = await loginUser(email, password);
      const decoded = decodeToken(data.accessToken)
      console.log('Decode token', decoded);

      const user = {
        id: decoded.sub,
        email: decoded.email,
        firstName: decoded.email.split('@')[0],
        roles: decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
      }
      onLoginSuccess(user, data.accessToken)
      navigate(redirect, { replace: true })

    }catch(error){
      setError(
        error.response?.data?.message || 'Invalid email or password. Please try again.'
      );
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className='auth-page'>
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo-circle">
            <i className='fa-solid fa-bowl-food'></i>
          </div>
          <h1 className='auth-title'>Welcome back</h1>
          <p className='auth-subtitle'>Sign in to your CamEats account</p>
        </div>
        {error && (
          <div className='auth-error'>
              <i className='fa-solid fa-circle-exclamation'></i>
              {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='auth-form'>
            <div className="form-field">
              <label>Email address</label>
              <div className="input-wrap">
                <i className='fa-regular fa-envelope'></i>
                <input
                   type="email"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   placeholder='your@gmail.com' 
                   required
                   autoComplete='email'
                 />
              </div>
            </div>

            <div className="form-field">
              <label>Password</label>
              <div className="input-wrap">
                <i className='fa-regular fa-lock'></i>
                <input
                   type={showPassword ? 'text' : 'password'}
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   placeholder='Enter your password' 
                   required
                   autoComplete='current-password'
                 />
                 <button 
                    className='input-toggle-btn'
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label='Toggle password visibility'
                 >
                  <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                 </button>
              </div>
            </div>

            <div className="auth-forgot">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>
          <button
            type='submit'
            className='auth-submit-btn'
            disabled={loading}
          >
            {loading ? (
              <>
                <i className='fa-solid fa-spinner fa-spin'></i>
                Signing in...
              </>
            ) : 'Sign in'}
          </button>
        </form>
        <p className='auth-switch'>
          Don't have an account?{' '}
          <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  )
}

export default LoginPage
