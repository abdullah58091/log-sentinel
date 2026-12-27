import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InteractiveBackground from '../components/InteractiveBackground'

function Register() {
  const [showEmailForm, setShowEmailForm] = useState(false)

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleRegister = async (event) => {
    event.preventDefault()

    if (!acceptedTerms) {
      alert('Please accept the Terms of Service and Privacy Policy.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))

        throw new Error(
          errorData.message || 'Registration failed'
        )
      }

      alert('Registration successful! You can now login.')

      navigate('/login')
    } catch (error) {
      alert(error.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignup = () => {
    alert('Google authentication needs backend OAuth configuration.')
  }

  const handleGithubSignup = () => {
    alert('GitHub authentication needs backend OAuth configuration.')
  }

  return (
    <div className="register-page">

      {/* Animated Background */}
      <InteractiveBackground />

      {/* Navbar */}
      <header className="register-navbar">

        <Link to="/register" className="register-brand">

          <span className="register-brand-icon">
            LS
          </span>

          <span>
            Log<span className="register-brand-accent">Sentinel</span>
          </span>

        </Link>

        <div className="register-navbar-right">

          <span>Already have an account?</span>

          <Link to="/login">
            Sign in
          </Link>

        </div>

      </header>

      {/* Main Content */}
      <main className="register-main">

        <div className="register-card">

          {!showEmailForm ? (

            <>
              {/* Heading */}
              <div className="register-heading">

                <h1>Create your account</h1>

                <p>
                  Start monitoring your application logs,
                  detecting incidents and managing your
                  infrastructure with Log Sentinel.
                </p>

              </div>

              {/* Terms Checkbox */}
              <div className="register-terms">

                <input
                  type="checkbox"
                  id="terms"
                  checked={acceptedTerms}
                  onChange={(event) =>
                    setAcceptedTerms(event.target.checked)
                  }
                />

                <label htmlFor="terms">

                  By signing up below, I agree to the
                  Log Sentinel{' '}

                  <a href="#terms">
                    Terms of Service
                  </a>

                  {' '}and Log Sentinel{' '}

                  <a href="#privacy">
                    Privacy Policy.
                  </a>

                </label>

              </div>

              {/* Google Signup */}
              <button
                type="button"
                className="register-social-button"
                onClick={handleGoogleSignup}
              >

                <svg
                  viewBox="0 0 48 48"
                  width="23"
                  height="23"
                  aria-hidden="true"
                >
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                  />

                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.91c-.58 2.96-2.26 5.48-4.72 7.18l7.62 5.91c4.45-4.11 7.17-10.17 7.17-17.56Z"
                  />

                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a23.95 23.95 0 0 0 0 21.56l7.98-6.19Z"
                  />

                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.9-5.89l-7.62-5.91c-2.12 1.43-4.84 2.28-8.28 2.28-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                  />
                </svg>

                <span>Sign Up with Google</span>

              </button>

              {/* GitHub Signup */}
              <button
                type="button"
                className="register-social-button"
                onClick={handleGithubSignup}
              >

                <svg
                  viewBox="0 0 24 24"
                  width="23"
                  height="23"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.43-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.21-5.08 5.49.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                  />
                </svg>

                <span>Sign Up with GitHub</span>

              </button>

              {/* Email Signup */}
              <button
                type="button"
                className="register-email-button"
                onClick={() => setShowEmailForm(true)}
              >
                Sign Up with Email
              </button>

            </>

          ) : (

            <>
              {/* Email Registration Form */}
              <div className="register-heading">

                <h1>Create your account</h1>

                <p>
                  Enter your details to create your
                  Log Sentinel account.
                </p>

              </div>

              <form
                onSubmit={handleRegister}
                className="register-form"
              >

                <div className="register-field">

                  <label htmlFor="username">
                    Username
                  </label>

                  <input
                    id="username"
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(event) =>
                      setUsername(event.target.value)
                    }
                    required
                  />

                </div>

                <div className="register-field">

                  <label htmlFor="email">
                    Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) =>
                      setEmail(event.target.value)
                    }
                    required
                  />

                </div>

                <div className="register-field">

                  <label htmlFor="password">
                    Password
                  </label>

                  <input
                    id="password"
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    required
                  />

                </div>

                <button
                  type="submit"
                  className="register-email-button"
                  disabled={loading}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>

              </form>

              <button
                type="button"
                className="register-back-button"
                onClick={() => setShowEmailForm(false)}
              >
                ← Back to signup options
              </button>

            </>

          )}

        </div>

      </main>

    </div>
  )
}

export default Register