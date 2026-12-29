import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
    const [search, setSearch] = useState('')
    const navigate = useNavigate()

    const handleSearch = (e) => {
        e.preventDefault()

        if (search.trim()) {
            navigate('/logs')
        }
    }

    return (
        <header className="ls-navbar">

            <Link to="/dashboard" className="ls-brand">
                <span className="ls-brand-icon">LS</span>

                <span>
                    Log<span className="ls-brand-accent">Sentinel</span>
                </span>
            </Link>

            <div className="ls-navbar-content">

                <form className="ls-search" onSubmit={handleSearch}>
                    <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                        <path d="m16 16 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>

                    <input
                        type="search"
                        placeholder="Go to logs..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </form>

                <div className="ls-navbar-actions">

                    <Link
                        to="/incidents"
                        className="ls-notification"
                        title="View incidents"
                    >
                        <svg viewBox="0 0 24 24" fill="none">
                            <path
                                d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M10 21h4"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                            />
                        </svg>
                    </Link>

                    <Link to="/profile" className="ls-user-profile">
                        <span className="ls-user-avatar">U</span>

                        <span className="ls-user-label">
                            My Profile
                        </span>

                        <svg viewBox="0 0 24 24" fill="none">
                            <path
                                d="m7 10 5 5 5-5"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </Link>

                </div>
            </div>
        </header>
    )
}

export default Navbar