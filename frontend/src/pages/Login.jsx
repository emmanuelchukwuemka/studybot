import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';
import './FormStyles.css';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => {
    return /^\S+@\S+\.\S+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Email is required.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    // Simulate instant sign-in without password
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setLoading(false);
      
      // Create a mock user object
      const userData = {
        id: Math.floor(Math.random() * 1000),
        email: email,
        username: email.split('@')[0],
        role: role
      };
      
      // Login with the auth context
      login(userData, role);
      
      // Redirect user to appropriate dashboard based on selected role
      switch (role) {
        case 'student':
          navigate('/student');
          break;
        case 'teacher':
          navigate('/teacher');
          break;
        case 'admin':
          navigate('/admin');
          break;
        case 'parent':
          navigate('/parent');
          break;
        default:
          navigate('/');
      }
    }, 1000);
  };

  return (
    <div className="form-container">
      <div className="form-wrapper">
        <h2 className="form-title">Sign In</h2>
        {error && (
          <div className="form-error">{error}</div>
        )}
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role" className="form-label">
              Sign in as
            </label>
            <select
              id="role"
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
              <option value="parent">Parent</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="form-button"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="form-footer">
          Don't have an account?{' '}
          <Link to="/register" className="form-link">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;