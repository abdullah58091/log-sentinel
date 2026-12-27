import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import InteractiveBackground from '../components/InteractiveBackground'

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [notice, setNotice] = useState('')

    const navigate = useNavigate()

    const handleLogin = async (event) => {
        event.preventDefault()

        setLoading(true)
        setError('')
        setNotice('')

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username,
                    password,
                }),
            })

            if (!response.ok) {
                throw new Error('Invalid credentials')
            }

            const data = await response.json()

            if (!data.token) {
                throw new Error('Authentication token not received')
            }

            localStorage.setItem('token', data.token)

            navigate('/dashboard')

        } catch (error) {
            setError(
                'Login failed. Please check your email/username and password.'
            )
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleLogin = () => {
        setNotice(
            'Google Sign In will be available after backend OAuth configuration.'
        )
    }

    const handleGithubLogin = () => {
        setNotice(
            'GitHub Sign In will be available after backend OAuth configuration.'
        )
    }

    const handleForgotPassword = (event) => {
        event.preventDefault()

        setNotice(
            'Password recovery is not configured yet. Please contact the administrator.'
        )
    }

    return (
        <div className="login-page">

            <InteractiveBackground />

            {/* NAVBAR */}

            <header className="login-navbar">

                <Link to="/" className="login-brand">

                    <div className="login-brand-icon">
                        LS
                    </div>

                    <span>
                        Log<span className="brand-accent">Sentinel</span>
                    </span>

                </Link>

                <div className="login-navbar-right">

                    <span>Don't have an account?</span>

                    <Link to="/register">
                        Sign up
                    </Link>

                </div>

            </header>

            {/* LOGIN CONTENT */}

            <main className="login-main">

                <div className="login-card">

                    <div className="login-card-heading">

                        <h1>Log in to your account</h1>

                    </div>

                    {/* LOGIN FORM */}

                    <form onSubmit={handleLogin}>

                        <div className="login-field">

                            <label htmlFor="username">
                                Email / Username<span>*</span>
                            </label>

                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(event) =>
                                    setUsername(event.target.value)
                                }
                                placeholder="Enter your email or username"
                                autoComplete="username"
                                required
                            />

                        </div>

                        <div className="login-field">

                            <label htmlFor="password">
                                Password<span>*</span>
                            </label>

                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                required
                            />

                        </div>

                        {error && (
                            <div className="login-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="login-submit"
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Log In'}
                        </button>

                    </form>

                    {/* DIVIDER */}

                    <div className="login-divider">
                        <span></span>
                    </div>

                    {/* GOOGLE LOGIN */}

                    <button
                        type="button"
                        className="login-social-button"
                        onClick={handleGoogleLogin}
                    >

                        <svg
                            viewBox="0 0 48 48"
                            width="21"
                            height="21"
                            aria-hidden="true"
                        >
                            <path
                                fill="#4285F4"
                                d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15z"
                            />
                            <path
                                fill="#34A853"
                                d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.2H5.8a20 20 0 0 0 0 17.8z"
                            />
                            <path
                                fill="#EA4335"
                                d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.2C14.2 15.6 18.7 12 24 12z"
                            />
                        </svg>

                        <span>Sign In with Google</span>

                    </button>

                    {/* GITHUB LOGIN */}

                    <button
                        type="button"
                        className="login-social-button"
                        onClick={handleGithubLogin}
                    >

                        <svg
                            viewBox="0 0 24 24"
                            width="21"
                            height="21"
                            fill="currentColor"
                            aria-hidden="true"
                        >
                            <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.76 2.02 3.15 1.43.1-.72.39-1.2.7-1.48-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.43-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.13-1.44 3.07-1.14 3.07-1.14.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.1 5.5.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8z" />
                        </svg>

                        <span>Sign In with GitHub</span>

                    </button>

                    {/* FORGOT PASSWORD */}

                    <div className="login-forgot">

                        <button
                            type="button"
                            onClick={handleForgotPassword}
                        >
                            Forgot Password?
                        </button>

                    </div>

                    {/* NOTIFICATION */}

                    {notice && (
                        <div className="login-notice">
                            {notice}
                        </div>
                    )}

                    {/* FOOTER */}

                    <div className="login-card-footer">

                        <span>Don't have an account?</span>

                        <Link to="/register">
                            Sign up
                        </Link>

                    </div>

                </div>

            </main>

        </div>
    )
}

export default Login