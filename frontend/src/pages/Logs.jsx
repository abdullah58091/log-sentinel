import { useEffect, useState } from 'react'

const LOG_LEVELS = ['TRACE', 'DEBUG', 'INFO', 'WARN', 'ERROR', 'FATAL']

const initialLog = {
  level: 'ERROR',
  message: '',
  source: '',
}

const initialFilters = {
  search: '',
  level: '',
  source: '',
  from: '',
  to: '',
}

const levelStyles = {
  TRACE: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  DEBUG: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  INFO: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  WARN: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  ERROR: 'bg-red-500/10 text-red-400 border-red-500/20',
  FATAL: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
}

function Logs() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Create Log State
  const [newLog, setNewLog] = useState(initialLog)
  const [creating, setCreating] = useState(false)
  const [createMessage, setCreateMessage] = useState('')

  // Refresh
  const [refreshKey, setRefreshKey] = useState(0)

  // Search and Filter State
  const [search, setSearch] = useState('')
  const [level, setLevel] = useState('')
  const [source, setSource] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  const [appliedFilters, setAppliedFilters] = useState(initialFilters)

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
        setTotalPages(0)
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
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newLog),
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
      setNewLog(initialLog)

      // Clear filters and refresh log list
      setSearch('')
      setLevel('')
      setSource('')
      setFrom('')
      setTo('')

      setAppliedFilters(initialFilters)
      setPage(0)
      setRefreshKey((current) => current + 1)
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

    setError('')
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
    setError('')
    setAppliedFilters(initialFilters)
  }

  // Refresh Logs
  const handleRefresh = () => {
    setRefreshKey((current) => current + 1)
  }

  // Format Timestamp
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'N/A'

    const date = new Date(timestamp)

    if (Number.isNaN(date.getTime())) {
      return timestamp
    }

    return date.toLocaleString()
  }

  const inputClass =
    'w-full rounded-xl border border-slate-700 bg-[#0b1424] px-4 py-3 text-sm text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10'

  const labelClass =
    'mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400'

  return (
    <div className="min-h-screen bg-[#080e1b] p-4 text-slate-200 sm:p-6 lg:p-8">

      <div className="mx-auto max-w-[1600px]">

        {/* PAGE HEADER */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
              Log Management
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Application Logs
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Monitor, create, search and analyze your application logs.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#111c2e] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg
              className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                d="M20 7v5h-5M4 17v-5h5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Refresh Logs
          </button>

        </div>

        {/* SUMMARY CARDS */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

          <div className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5 shadow-lg shadow-black/10">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-400">
                  Total Matching Logs
                </p>

                <h2 className="mt-3 text-3xl font-bold text-white">
                  {totalElements.toLocaleString()}
                </h2>

                <p className="mt-2 text-xs text-slate-500">
                  Based on current filters
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5 shadow-lg shadow-black/10">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-400">
                  Logs on This Page
                </p>

                <h2 className="mt-3 text-3xl font-bold text-white">
                  {logs.length}
                </h2>

                <p className="mt-2 text-xs text-slate-500">
                  Maximum {pageSize} logs per page
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path
                    d="M8 8h8M8 12h8M8 16h5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111c2e] p-5 shadow-lg shadow-black/10 sm:col-span-2 xl:col-span-1">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-sm text-slate-400">
                  Current Page
                </p>

                <h2 className="mt-3 text-3xl font-bold text-white">
                  {totalPages > 0 ? page + 1 : 0}
                  <span className="ml-2 text-lg font-medium text-slate-500">
                    / {totalPages}
                  </span>
                </h2>

                <p className="mt-2 text-xs text-slate-500">
                  Log pagination
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

            </div>
          </div>

        </div>

        {/* CREATE NEW LOG */}
        <section className="mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#111c2e] shadow-xl shadow-black/10">

          <div className="flex items-center gap-3 border-b border-slate-800 px-6 py-5">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M12 5v14M5 12h14"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div>
              <h2 className="font-semibold text-white">
                Create New Log
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Manually add a new application log entry.
              </p>
            </div>

          </div>

          <form onSubmit={handleCreateLog} className="p-6">

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

              <div>
                <label className={labelClass}>
                  Log Level
                </label>

                <select
                  required
                  value={newLog.level}
                  onChange={(e) =>
                    setNewLog({
                      ...newLog,
                      level: e.target.value,
                    })
                  }
                  className={inputClass}
                >
                  {LOG_LEVELS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Source
                </label>

                <input
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Enter log source..."
                  value={newLog.source}
                  onChange={(e) =>
                    setNewLog({
                      ...newLog,
                      source: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Message
                </label>

                <input
                  type="text"
                  required
                  maxLength={5000}
                  placeholder="Enter log message..."
                  value={newLog.message}
                  onChange={(e) =>
                    setNewLog({
                      ...newLog,
                      message: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">

              <button
                type="submit"
                disabled={creating}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-bold text-[#07111f] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {creating ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#07111f]/30 border-t-[#07111f]" />
                    Creating...
                  </>
                ) : (
                  <>
                    <span className="text-lg leading-none">+</span>
                    Create Log
                  </>
                )}
              </button>

              {createMessage && (
                <p
                  className={`text-sm ${
                    createMessage.includes('successfully')
                      ? 'text-emerald-400'
                      : 'text-red-400'
                  }`}
                >
                  {createMessage}
                </p>
              )}

            </div>

          </form>

        </section>

        {/* SEARCH AND FILTERS */}
        <section className="mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#111c2e] shadow-xl shadow-black/10">

          <div className="flex items-center gap-3 border-b border-slate-800 px-6 py-5">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="11" cy="11" r="7" />
                <path
                  d="m16 16 4 4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div>
              <h2 className="font-semibold text-white">
                Search & Filter Logs
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Find specific logs using search and filter options.
              </p>
            </div>

          </div>

          <form onSubmit={handleSearch} className="p-6">

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

              <div>
                <label className={labelClass}>
                  Search Message
                </label>

                <input
                  type="text"
                  placeholder="Search log messages..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Log Level
                </label>

                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className={inputClass}
                >
                  <option value="">All Levels</option>

                  {LOG_LEVELS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Source
                </label>

                <input
                  type="text"
                  placeholder="Enter log source..."
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  From Date
                </label>

                <input
                  type="datetime-local"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  To Date
                </label>

                <input
                  type="datetime-local"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className={inputClass}
                />
              </div>

            </div>

            <div className="mt-6 flex flex-wrap gap-3">

              <button
                type="submit"
                className="rounded-xl bg-cyan-500 px-6 py-3 text-sm font-bold text-[#07111f] transition hover:bg-cyan-400"
              >
                Apply Filters
              </button>

              <button
                type="button"
                onClick={handleClearFilters}
                className="rounded-xl border border-slate-700 bg-[#0b1424] px-6 py-3 text-sm font-semibold text-slate-300 transition hover:border-slate-500 hover:bg-slate-800"
              >
                Clear Filters
              </button>

            </div>

          </form>

        </section>

        {/* LOG RESULTS */}
        <section className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111c2e] shadow-xl shadow-black/10">

          <div className="flex flex-col justify-between gap-3 border-b border-slate-800 px-6 py-5 sm:flex-row sm:items-center">

            <div>
              <h2 className="font-semibold text-white">
                Log Records
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Latest application logs appear first.
              </p>
            </div>

            {!loading && !error && (
              <span className="w-fit rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-400">
                {totalElements.toLocaleString()} Records
              </span>
            )}

          </div>

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center justify-center px-6 py-20">

              <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />

              <p className="mt-4 text-sm text-slate-400">
                Loading application logs...
              </p>

            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="m-6 rounded-xl border border-red-500/20 bg-red-500/10 p-5">

              <div className="flex items-start gap-3">

                <span className="text-xl text-red-400">
                  !
                </span>

                <div>
                  <h3 className="font-semibold text-red-400">
                    Unable to Load Logs
                  </h3>

                  <p className="mt-1 text-sm text-red-300/80">
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={handleRefresh}
                    className="mt-3 text-sm font-semibold text-red-300 underline underline-offset-4 hover:text-white"
                  >
                    Try Again
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* Empty State */}
          {!loading && !error && logs.length === 0 && (
            <div className="flex flex-col items-center justify-center px-6 py-20 text-center">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-700 bg-[#0b1424] text-slate-500">

                <svg
                  className="h-8 w-8"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path
                    d="M8 8h8M8 12h8M8 16h4"
                    strokeLinecap="round"
                  />
                </svg>

              </div>

              <h3 className="mt-5 text-lg font-semibold text-white">
                No Logs Found
              </h3>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                No logs match your current search or filters. Try changing
                your filters or create a new log.
              </p>

            </div>
          )}

          {/* Logs Table */}
          {!loading && !error && logs.length > 0 && (
            <>

              <div className="overflow-x-auto">

                <table className="w-full min-w-[850px] text-left">

                  <thead className="bg-[#0b1424]">

                    <tr className="border-b border-slate-800">

                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        ID
                      </th>

                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Level
                      </th>

                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Message
                      </th>

                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Source
                      </th>

                      <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Timestamp
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-slate-800/80">

                    {logs.map((log) => (

                      <tr
                        key={log.id}
                        className="transition hover:bg-slate-800/30"
                      >

                        <td className="whitespace-nowrap px-6 py-5 text-sm font-medium text-slate-400">
                          #{log.id}
                        </td>

                        <td className="whitespace-nowrap px-6 py-5">

                          <span
                            className={`inline-flex items-center rounded-lg border px-3 py-1.5 text-xs font-bold ${
                              levelStyles[log.level] ||
                              'border-slate-700 bg-slate-800 text-slate-300'
                            }`}
                          >
                            {log.level || 'UNKNOWN'}
                          </span>

                        </td>

                        <td className="max-w-md px-6 py-5">

                          <p className="break-words text-sm leading-6 text-slate-300">
                            {log.message || 'No message'}
                          </p>

                        </td>

                        <td className="whitespace-nowrap px-6 py-5">

                          <span className="rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300">
                            {log.source || 'N/A'}
                          </span>

                        </td>

                        <td className="whitespace-nowrap px-6 py-5 text-sm text-slate-400">
                          {formatTimestamp(log.timestamp)}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

              {/* PAGINATION */}
              <div className="flex flex-col justify-between gap-4 border-t border-slate-800 px-6 py-5 sm:flex-row sm:items-center">

                <p className="text-sm text-slate-500">
                  Showing{' '}
                  <span className="font-semibold text-slate-300">
                    {page * pageSize + 1}
                    {' - '}
                    {page * pageSize + logs.length}
                  </span>
                  {' '}of{' '}
                  <span className="font-semibold text-slate-300">
                    {totalElements}
                  </span>
                  {' '}logs
                </p>

                <div className="flex items-center gap-3">

                  <button
                    type="button"
                    disabled={page === 0 || loading}
                    onClick={() =>
                      setPage((current) => current - 1)
                    }
                    className="rounded-xl border border-slate-700 bg-[#0b1424] px-5 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-400 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Previous
                  </button>

                  <span className="text-sm font-medium text-slate-400">
                    {totalPages > 0 ? page + 1 : 0}
                    {' / '}
                    {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={page + 1 >= totalPages || loading}
                    onClick={() =>
                      setPage((current) => current + 1)
                    }
                    className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-bold text-[#07111f] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    Next
                  </button>

                </div>

              </div>

            </>
          )}

        </section>

        {/* FOOTER */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-1">

          <p className="text-xs text-slate-600">
            Log Sentinel · Application Log Management
          </p>

          <p className="text-xs text-slate-600">
            Sorted by latest timestamp
          </p>

        </div>

      </div>

    </div>
  )
}

export default Logs