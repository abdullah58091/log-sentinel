import { useEffect, useState } from 'react'

function Logs() {
    const [logs, setLogs] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Create Log State
    const [newLog, setNewLog] = useState({
        level: 'ERROR',
        message: '',
        source: ''
    })

    const [creating, setCreating] = useState(false)
    const [createMessage, setCreateMessage] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)

    // Search and Filter State
    const [search, setSearch] = useState('')
    const [level, setLevel] = useState('')
    const [source, setSource] = useState('')
    const [from, setFrom] = useState('')
    const [to, setTo] = useState('')

    const [appliedFilters, setAppliedFilters] = useState({
        search: '',
        level: '',
        source: '',
        from: '',
        to: '',
    })

    // Pagination
    const [page, setPage] = useState(0)
    const [totalPages, setTotalPages] = useState(0)
    const [totalElements, setTotalElements] = useState(0)

    const pageSize = 20

    // Fetch Logs
    useEffect(() => {
        const fetchLogs = async () => {
            setLoading(true)
            setError('')

            try {
                const token = localStorage.getItem('token')

                if (!token) {
                    throw new Error('Please login to view logs.')
                }

                const params = new URLSearchParams()

                params.append('page', page)
                params.append('size', pageSize)
                params.append('sort', 'timestamp,desc')

                if (appliedFilters.search) {
                    params.append('search', appliedFilters.search)
                }

                if (appliedFilters.level) {
                    params.append('level', appliedFilters.level)
                }

                if (appliedFilters.source) {
                    params.append('source', appliedFilters.source)
                }

                if (appliedFilters.from) {
                    params.append('from', `${appliedFilters.from}:00`)
                }

                if (appliedFilters.to) {
                    params.append('to', `${appliedFilters.to}:00`)
                }

                const response = await fetch(
                    `/api/logs?${params.toString()}`,
                    {
                        method: 'GET',
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                )

                if (!response.ok) {
                    throw new Error(
                        `Failed to fetch logs. Status: ${response.status}`
                    )
                }

                const data = await response.json()

                const logData = Array.isArray(data)
                    ? data
                    : data.content || []

                setLogs(logData)

                if (!Array.isArray(data)) {
                    setTotalPages(data.totalPages || 0)
                    setTotalElements(data.totalElements || 0)
                } else {
                    setTotalPages(logData.length > 0 ? 1 : 0)
                    setTotalElements(logData.length)
                }

            } catch (err) {
                console.error('Logs fetching error:', err)
                setError(err.message || 'Unable to load logs.')
                setLogs([])
                setTotalElements(0)
            } finally {
                setLoading(false)
            }
        }

        fetchLogs()
    }, [page, appliedFilters, refreshKey])

    // Create New Log
    const handleCreateLog = async (event) => {
        event.preventDefault()

        setCreating(true)
        setCreateMessage('')

        try {
            const token = localStorage.getItem('token')

            if (!token) {
                throw new Error('Please login first.')
            }

            const response = await fetch('/api/logs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(newLog)
            })

            const responseText = await response.text()

            let data = {}

            try {
                data = responseText ? JSON.parse(responseText) : {}
            } catch {
                data = { message: responseText }
            }

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    data.error ||
                    `Failed to create log. Status: ${response.status}`
                )
            }

            setCreateMessage('Log created successfully!')

            setNewLog({
                level: 'ERROR',
                message: '',
                source: ''
            })

            // Clear filters and refresh log list
            setSearch('')
            setLevel('')
            setSource('')
            setFrom('')
            setTo('')

            setAppliedFilters({
                search: '',
                level: '',
                source: '',
                from: '',
                to: ''
            })

            setPage(0)
            setRefreshKey(current => current + 1)

        } catch (err) {
            console.error('Create log error:', err)
            setCreateMessage(err.message || 'Unable to create log.')
        } finally {
            setCreating(false)
        }
    }

    // Apply Search and Filters
    const handleSearch = (event) => {
        event.preventDefault()

        if (from && to && new Date(from) > new Date(to)) {
            setError('Start date cannot be later than end date.')
            return
        }

        setPage(0)

        setAppliedFilters({
            search: search.trim(),
            level,
            source: source.trim(),
            from,
            to,
        })
    }

    // Clear Filters
    const handleClearFilters = () => {
        setSearch('')
        setLevel('')
        setSource('')
        setFrom('')
        setTo('')

        setPage(0)

        setAppliedFilters({
            search: '',
            level: '',
            source: '',
            from: '',
            to: '',
        })
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <div>
                <h1 className="text-3xl font-bold text-gray-800">
                    Logs
                </h1>

                <p className="mt-2 text-gray-600">
                    View, create, search and filter application logs.
                </p>
            </div>

            {/* Create New Log */}

            <form
                onSubmit={handleCreateLog}
                className="mt-8 bg-white rounded-xl shadow p-6"
            >
                <h2 className="text-xl font-semibold text-gray-800 mb-5">
                    Create New Log
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Log Level
                        </label>

                        <select
                            required
                            value={newLog.level}
                            onChange={(e) => setNewLog({
                                ...newLog,
                                level: e.target.value
                            })}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                        >
                            <option value="TRACE">TRACE</option>
                            <option value="DEBUG">DEBUG</option>
                            <option value="INFO">INFO</option>
                            <option value="WARN">WARN</option>
                            <option value="ERROR">ERROR</option>
                            <option value="FATAL">FATAL</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Source
                        </label>

                        <input
                            type="text"
                            required
                            maxLength={100}
                            placeholder="Enter log source..."
                            value={newLog.source}
                            onChange={(e) => setNewLog({
                                ...newLog,
                                source: e.target.value
                            })}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Message
                        </label>

                        <input
                            type="text"
                            required
                            maxLength={5000}
                            placeholder="Enter log message..."
                            value={newLog.message}
                            onChange={(e) => setNewLog({
                                ...newLog,
                                message: e.target.value
                            })}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                        />
                    </div>

                </div>

                <button
                    type="submit"
                    disabled={creating}
                    className="mt-5 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg disabled:opacity-50"
                >
                    {creating ? 'Creating...' : 'Create Log'}
                </button>

                {createMessage && (
                    <p className={`mt-4 text-sm ${
                        createMessage.includes('successfully')
                            ? 'text-green-600'
                            : 'text-red-600'
                    }`}>
                        {createMessage}
                    </p>
                )}
            </form>

            {/* Search and Filters */}

            <form
                onSubmit={handleSearch}
                className="mt-8 bg-white rounded-xl shadow p-6"
            >
                <h2 className="text-xl font-semibold text-gray-800 mb-5">
                    Search & Filter Logs
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Search Message
                        </label>

                        <input
                            type="text"
                            placeholder="Search log messages..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Log Level
                        </label>

                        <select
                            value={level}
                            onChange={(e) => setLevel(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                        >
                            <option value="">All Levels</option>
                            <option value="TRACE">TRACE</option>
                            <option value="DEBUG">DEBUG</option>
                            <option value="INFO">INFO</option>
                            <option value="WARN">WARN</option>
                            <option value="ERROR">ERROR</option>
                            <option value="FATAL">FATAL</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Source
                        </label>

                        <input
                            type="text"
                            placeholder="Enter log source..."
                            value={source}
                            onChange={(e) => setSource(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            From Date
                        </label>

                        <input
                            type="datetime-local"
                            value={from}
                            onChange={(e) => setFrom(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            To Date
                        </label>

                        <input
                            type="datetime-local"
                            value={to}
                            onChange={(e) => setTo(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2"
                        />
                    </div>

                </div>

                <div className="flex flex-wrap gap-3 mt-6">

                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg"
                    >
                        Apply Filters
                    </button>

                    <button
                        type="button"
                        onClick={handleClearFilters}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-6 py-2 rounded-lg"
                    >
                        Clear Filters
                    </button>

                </div>
            </form>

            {/* Results */}

            <div className="mt-8">

                {!loading && !error && (
                    <p className="text-gray-600 mb-4">
                        Total Results: {totalElements}
                    </p>
                )}

                {loading && (
                    <p className="text-gray-500 bg-white rounded-xl shadow p-6">
                        Loading logs...
                    </p>
                )}

                {error && (
                    <p className="text-red-600 bg-white rounded-xl shadow p-6">
                        {error}
                    </p>
                )}

                {!loading && !error && logs.length === 0 && (
                    <div className="bg-white rounded-xl shadow p-6">
                        <p className="text-gray-500">
                            No logs found matching your search or filters.
                        </p>
                    </div>
                )}

                {!loading && !error && logs.length > 0 && (
                    <div className="bg-white rounded-xl shadow overflow-hidden">

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-gray-800 text-white">
                                    <tr>
                                        <th className="px-6 py-4">ID</th>
                                        <th className="px-6 py-4">Level</th>
                                        <th className="px-6 py-4">Message</th>
                                        <th className="px-6 py-4">Source</th>
                                        <th className="px-6 py-4">Timestamp</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {logs.map((log) => (
                                        <tr
                                            key={log.id}
                                            className="border-b border-gray-200 hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4 text-gray-700">
                                                {log.id}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="font-medium">
                                                    {log.level}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-gray-700">
                                                {log.message}
                                            </td>

                                            <td className="px-6 py-4 text-gray-700">
                                                {log.source}
                                            </td>

                                            <td className="px-6 py-4 text-gray-700">
                                                {log.timestamp}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>

                        {/* Pagination */}

                        <div className="flex flex-wrap justify-between items-center gap-4 p-5 border-t">

                            <p className="text-sm text-gray-600">
                                Page {totalPages > 0 ? page + 1 : 0} of {totalPages}
                            </p>

                            <div className="flex gap-3">

                                <button
                                    type="button"
                                    disabled={page === 0 || loading}
                                    onClick={() => setPage(current => current - 1)}
                                    className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                                >
                                    Previous
                                </button>

                                <button
                                    type="button"
                                    disabled={page + 1 >= totalPages || loading}
                                    onClick={() => setPage(current => current + 1)}
                                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
                                >
                                    Next
                                </button>

                            </div>

                        </div>

                    </div>
                )}

            </div>

        </div>
    )
}

export default Logs