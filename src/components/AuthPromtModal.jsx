import { Link } from 'react-router-dom'
import './styles/AuthPromptModal.css'

const AuthPromptModal = ({ message, onClose, redirectPath }) => {
    return (
        <div className="auth-modal-backdrop" onClick={onClose}>
            <div
                className="auth-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button className="auth-modal-close" onClick={onClose}>
                    <i className="fa-solid fa-xmark"></i>
                </button>

                <div className="auth-modal-icon">
                    <i className="fa-solid fa-lock"></i>
                </div>

                <h3 className="auth-modal-title">Sign in required</h3>
                <p className="auth-modal-message">{message}</p>

                <div className="auth-modal-actions">
                    <Link
                        to={`/login${redirectPath ? `?redirect=${redirectPath}` : ''}`}
                        className="auth-modal-btn-primary"
                        onClick={onClose}
                    >
                        Sign in
                    </Link>
                    <Link
                        to={`/register${redirectPath ? `?redirect=${redirectPath}` : ''}`}
                        className="auth-modal-btn-outline"
                        onClick={onClose}
                    >
                        Create account
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default AuthPromptModal