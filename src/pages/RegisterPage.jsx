import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import { decodeToken, loginUser, registerUser } from "../services/authService";
import './styles/AuthPage.css'


const RegisterPage = ({onLoginSuccess}) => {
  const [form, setForm]  = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [profilePicture, setProfilePicture] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({...form, [e.target.name]: e.target.value});
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if(form.password !== form.confirmPassword){
      setError('Passwords do not match');
    }
    setLoading(true);

    try{
      const formData = new FormData();
      formData.append('FirstName', form.firstName);
      formData.append('LastName', form.lastName);
      formData.append('Email', form.email);
      formData.append('Password', form.password);
      if(profilePicture){
        formData.append('ProfilePictureFile', profilePicture)
      }
      await registerUser(formData);

      const loginData = await loginUser(form.email, form.password);
      const decoded = decodeToken(loginData.accessToken);

      const user = {
        id: decoded.sub,
        email: decoded,
        firstName: decoded.email.split('@')[1],
      }
      onLoginSuccess(user, loginData.accessToken);
      navigate('/', { replace: true })
    }catch(err){
      setError(err.response?.data?.message || 'Registration failed. Please try again')
    }finally{
      setLoading(false);
    }
  }
  return (
    <div className="auth-page">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo-circle">
              <i className="fa-solid fa-bowl-food"></i>
            </div>
            <h1 className="auth-title">Join CamEats</h1>
            <p className="auth-subtitle">Create your account and start exploring</p>
          </div>

          {error && (
            <div className="auth-error">
                <i className="fa-solid fa-circle-exclamation"></i>
                {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="auth-form">
                <div className="form-field">
                  <label>First name</label>
                  <div className="input-wrap">
                    <i className="fa-regular fa-user"></i>
                    <input 
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="e.g Jonathan kum"
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>Last name</label>
                  <div className="input-wrap">
                    <i className="fa-regular fa-user"></i>
                    <input 
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="e.g Kebeh"
                      required
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label>Email address</label>
                  <div className="input-wrap">
                    <i className="fa-regular fa-envelope"></i>
                    <input 
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@gmail.com"
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label>Password</label>
                  <div className="input-wrap">
                    <i className="fa-solid fa-lock"></i>
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create a password"
                      required
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="input-toggle-btn"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                </div>
                <div className="form-field">
                  <label>Confirm password</label>
                  <div className="input-wrap">
                    <i className="fa-solid fa-lock"></i>
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repeat your password"
                      required
                    />
                    {form.confirmPassword && form.password === form.confirmPassword && (
                      <i className="fa-solid fa-circle-check input-check-icon"></i>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label>Profile picture{' '} <span className="optional">(optional)</span></label>
                  <div className="input-wrap input-wrap--file">
                    <i className="fa-regular fa-image"></i>
                    <input 
                      type="file"
                      onChange={(e) => setProfilePicture(e.target.files[0])}
                      accept="image/*"
                    />
                  </div>
                    {profilePicture && (
                      <p className="file-selected">
                        <i className="fa-solid fa-check"></i>
                        {profilePicture.name}
                      </p>
                    )}
                </div>

                <button
                  type="submit"
                  className="auth-submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                       <i className="fa-solid fa-spinner fa-spin"></i>
                       Creating account...
                    </>
                    
                  ): 'Create account'}
                </button>
          </form>
          <p className="auth-switch">
            Already have an account? {' '}
            <Link to="/login">Sign in</Link>
          </p>
        </div>
    </div>
  )
}

export default RegisterPage
