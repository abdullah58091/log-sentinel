import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Dashboard() {

    const [stats, setStats] = useState({
        totalLogs: 0,
        errors: 0,
        critical: 0,
        openIncidents: 0,
        resolvedIncidents: 0
    })

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchDashboardSummary = useCallback(async () => {
        try {
            setError('')

            const token = localStorage.getItem('token')

            if (!token) {
                throw new Error('Authentication token not found.')
            }

            const response = await fetch('/api/dashboard/summary', {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            if (!response.ok) {
                throw new Error('Failed to fetch dashboard data')
            }

            const data = await response.json()

            setStats({
                totalLogs: Number(data.totalLogs ?? 0),
                errors: Number(data.errors ?? 0),
                critical: Number(data.critical ?? 0),
                openIncidents: Number(data.openIncidents ?? 0),
                resolvedIncidents: Number(data.resolvedIncidents ?? 0)
            })

        } catch (err) {
            setError(err.message || 'Unable to load dashboard data.')
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchDashboardSummary()
    }, [fetchDashboardSummary])

    const cards = [
        {
            title: 'Total Logs',
            value: stats.totalLogs,
            icon: '≋',
            color: 'cyan',
            description: 'Recorded application logs'
        },
        {
            title: 'Errors',
            value: stats.errors,
            icon: '!',
            color: 'purple',
            description: 'Error-level logs'
        },
        {
            title: 'Critical Logs',
            value: stats.critical,
            icon: '⚠',
            color: 'red',
            description: 'Critical-level logs'
        },
        {
            title: 'Open Incidents',
            value: stats.openIncidents,
            icon: '◷',
            color: 'orange',
            description: 'Incidents requiring attention'
        },
        {
            title: 'Resolved Incidents',
            value: stats.resolvedIncidents,
            icon: '✓',
            color: 'green',
            description: 'Successfully resolved'
        }
    ]

    const totalIncidents =
        stats.openIncidents + stats.resolvedIncidents

    const resolvedPercentage = totalIncidents > 0
        ? Math.round((stats.resolvedIncidents / totalIncidents) * 100)
        : 0

    return (
        <div className="ls-dashboard">

            {/* PAGE HEADER */}

            <div className="ls-page-header">

                <div>
                    <span className="ls-eyebrow">
                        MONITORING OVERVIEW
                    </span>

                    <h1>Dashboard</h1>

                    <p>
                        Monitor your application logs and manage incidents
                        from one place.
                    </p>
                </div>

                <button
                    className="ls-refresh-button"
                    onClick={fetchDashboardSummary}
                    disabled={loading}
                >
                    <span>↻</span>
                    Refresh
                </button>

            </div>

            {/* WELCOME BANNER */}

            <section className="ls-welcome-banner">

                <div className="ls-welcome-content">

                    <span className="ls-welcome-label">
                        LOG SENTINEL WORKSPACE
                    </span>

                    <h2>
                        Welcome back!
                    </h2>

                    <p>
                        Your application monitoring overview is ready.
                        Stay informed and keep your systems under control.
                    </p>

                    <div className="ls-status-indicator">
                        <span className="ls-status-dot"></span>
                        Dashboard connected
                    </div>

                </div>

                <div className="ls-welcome-art">
                    <div className="ls-shield">
                        <svg viewBox="0 0 100 110" fill="none">
                            <path
                                d="M50 5 88 20v29c0 27-17 45-38 56C29 94 12 76 12 49V20L50 5Z"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                d="m33 53 12 12 24-26"
                                stroke="currentColor"
                                strokeWidth="5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>

            </section>

            {/* LOADING */}

            {loading && (
                <div className="ls-loading">
                    <div className="ls-spinner"></div>
                    <p>Loading dashboard statistics...</p>
                </div>
            )}

            {/* ERROR */}

            {!loading && error && (
                <div className="ls-error">
                    <div>
                        <strong>Unable to load dashboard</strong>
                        <p>{error}</p>
                    </div>

                    <button onClick={fetchDashboardSummary}>
                        Try again
                    </button>
                </div>
            )}

            {/* STATISTICS */}

            {!loading && !error && (
                <>
                    <section className="ls-stats-grid">

                        {cards.map((card) => (
                            <article
                                key={card.title}
                                className={`ls-stat-card ${card.color}`}
                            >
                                <div className="ls-stat-top">
                                    <span className="ls-stat-title">
                                        {card.title}
                                    </span>

                                    <span className="ls-stat-icon">
                                        {card.icon}
                                    </span>
                                </div>

                                <h3>
                                    {card.value.toLocaleString()}
                                </h3>

                                <p>{card.description}</p>

                            </article>
                        ))}

                    </section>

                    {/* MAIN CONTENT */}

                    <section className="ls-content-grid">

                        {/* INCIDENT OVERVIEW */}

                        <article className="ls-panel">

                            <div className="ls-panel-header">
                                <div>
                                    <span className="ls-panel-icon cyan">
                                        ◈
                                    </span>

                                    <h3>Incident Overview</h3>
                                </div>

                                <Link to="/incidents">
                                    View all →
                                </Link>
                            </div>

                            <div className="ls-incident-total">
                                <span>Total tracked incidents</span>

                                <strong>{totalIncidents}</strong>
                            </div>

                            <div className="ls-progress-track">
                                <div
                                    className="ls-progress-fill"
                                    style={{
                                        width: `${resolvedPercentage}%`
                                    }}
                                ></div>
                            </div>

                            <div className="ls-incident-legend">

                                <div>
                                    <span className="legend-dot green"></span>
                                    <span>Resolved</span>
                                    <strong>{stats.resolvedIncidents}</strong>
                                </div>

                                <div>
                                    <span className="legend-dot orange"></span>
                                    <span>Open</span>
                                    <strong>{stats.openIncidents}</strong>
                                </div>

                            </div>

                            <div className="ls-resolution-message">
                                {resolvedPercentage}% of tracked incidents
                                are resolved.
                            </div>

                        </article>

                        {/* LOG OVERVIEW */}

                        <article className="ls-panel">

                            <div className="ls-panel-header">
                                <div>
                                    <span className="ls-panel-icon purple">
                                        ≋
                                    </span>

                                    <h3>Log Overview</h3>
                                </div>

                                <Link to="/logs">
                                    Explore logs →
                                </Link>
                            </div>

                            <div className="ls-log-overview">

                                <div className="ls-log-number">
                                    <span>Total recorded logs</span>
                                    <strong>{stats.totalLogs.toLocaleString()}</strong>
                                </div>

                                <div className="ls-log-number">
                                    <span>Error logs</span>
                                    <strong className="text-purple">
                                        {stats.errors.toLocaleString()}
                                    </strong>
                                </div>

                                <div className="ls-log-number">
                                    <span>Critical logs</span>
                                    <strong className="text-red">
                                        {stats.critical.toLocaleString()}
                                    </strong>
                                </div>

                            </div>

                            <div className="ls-log-footer">
                                <span className="ls-live-dot"></span>
                                Data retrieved from your dashboard API
                            </div>

                        </article>

                    </section>

                    {/* BOTTOM PANELS */}

                    <section className="ls-bottom-grid">

                        <article className="ls-activity-panel">

                            <div className="ls-panel-header">
                                <div>
                                    <span className="ls-panel-icon orange">
                                        ↗
                                    </span>

                                    <h3>Quick Actions</h3>
                                </div>
                            </div>

                            <div className="ls-quick-actions">

                                <Link to="/logs" className="ls-action-card">
                                    <span className="ls-action-icon cyan">
                                        ≋
                                    </span>

                                    <div>
                                        <strong>Explore Logs</strong>
                                        <p>Review application logs</p>
                                    </div>

                                    <span className="ls-action-arrow">→</span>
                                </Link>

                                <Link to="/incidents" className="ls-action-card">
                                    <span className="ls-action-icon orange">
                                        !
                                    </span>

                                    <div>
                                        <strong>Manage Incidents</strong>
                                        <p>Review incident status</p>
                                    </div>

                                    <span className="ls-action-arrow">→</span>
                                </Link>

                            </div>

                        </article>

                        {/* AI PANEL */}

                        <article className="ls-ai-panel">

                            <div className="ls-ai-glow"></div>

                            <div className="ls-ai-content">

                                <span className="ls-ai-badge">
                                    AI POWERED PLATFORM
                                </span>

                                <h3>
                                    Smarter Log Monitoring
                                </h3>

                                <p>
                                    Analyze your application logs and
                                    investigate incidents with Log Sentinel.
                                </p>

                                <Link to="/logs" className="ls-ai-button">
                                    Explore Logs →
                                </Link>

                            </div>

                            <div className="ls-ai-symbol">
                                ✦
                            </div>

                        </article>

                    </section>
                </>
            )}

            <footer className="ls-dashboard-footer">
                <span>Log Sentinel</span>
                <span>AI-Powered Log Analysis & Incident Management</span>
            </footer>

        </div>
    )
}

export default Dashboard