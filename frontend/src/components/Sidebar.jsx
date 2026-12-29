import { NavLink, useNavigate } from 'react-router-dom'

function Sidebar() {
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    const navigation = [
        {
            name: 'Dashboard',
            path: '/dashboard',
            icon: (
                <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />
            )
        },
        {
            name: 'Logs',
            path: '/logs',
            icon: (
                <>
                    <path d="M5 3h10l4 4v14H5z" />
                    <path d="M14 3v5h5M8 13h8M8 17h8" />
                </>
            )
        },
        {
            name: 'Incidents',
            path: '/incidents',
            icon: (
                <>
                    <path d="m12 3 10 18H2z" />
                    <path d="M12 9v5M12 17h.01" />
                </>
            )
        },
        {
            name: 'Profile',
            path: '/profile',
            icon: (
                <>
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21a8 8 0 0 1 16 0" />
                </>
            )
        }
    ]

    return (
        <aside className="ls-sidebar">

            <div className="ls-sidebar-heading">
                WORKSPACE
            </div>

            <nav className="ls-navigation">

                {navigation.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/dashboard'}
                        className={({ isActive }) =>
                            `ls-nav-link ${isActive ? 'active' : ''}`
                        }
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {item.icon}
                        </svg>

                        <span>{item.name}</span>
                    </NavLink>
                ))}

            </nav>

            <div className="ls-sidebar-bottom">

                <div className="ls-sidebar-security">
                    <div className="ls-security-icon">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path
                                d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"
                                stroke="currentColor"
                                strokeWidth="1.8"
                            />
                            <path
                                d="m9 12 2 2 4-4"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>

                    <h3>Log Sentinel</h3>
                    <p>Secure · Monitor · Protect</p>
                </div>

                <button
                    onClick={handleLogout}
                    className="ls-logout-button"
                >
                    <svg viewBox="0 0 24 24" fill="none">
                        <path
                            d="M10 17l5-5-5-5M15 12H3m9-9h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1h-8"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>

                    Logout
                </button>

            </div>
        </aside>
    )
}

export default Sidebar