import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API = '/api/incidents'

function Incidents() {
  const [incidents, setIncidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [actionId, setActionId] = useState(null)

  const [form, setForm] = useState({
    title: '',
    description: '',
    severity: 'MEDIUM',
    relatedLogId: '',
  })

  const token = localStorage.getItem('token')

  const getHeaders = (json = false) => ({
    ...(json ? { 'Content-Type': 'application/json' } : {}),
    Authorization: `Bearer ${token}`,
  })

  const loadIncidents = async () => {
    try {
      setError('')

      if (!token) {
        throw new Error('Please login to view incidents.')
      }

      const response = await fetch(API, {
        headers: getHeaders(),
      })

      if (!response.ok) {
        throw new Error(`Failed to load incidents (${response.status})`)
      }

      const data = await response.json()

      setIncidents(Array.isArray(data) ? data : data.content || [])
    } catch (err) {
      setError(err.message || 'Unable to load incidents.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadIncidents()
  }, [])

  const handleCreate = async (event) => {
    event.preventDefault()

    setSubmitting(true)
    setError('')
    setSuccess('')

    try {
      if (!token) {
        throw new Error('Please login first.')
      }

      const response = await fetch(API, {
        method: 'POST',
        headers: getHeaders(true),
        body: JSON.stringify({
          title: form.title.trim(),
          description: form.description.trim(),
          severity: form.severity,
          relatedLogId: Number(form.relatedLogId),
        }),
      })

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || `Creation failed (${response.status})`)
      }

      setSuccess('Incident created successfully!')

      setForm({
        title: '',
        description: '',
        severity: 'MEDIUM',
        relatedLogId: '',
      })

      await loadIncidents()
    } catch (err) {
      setError(err.message || 'Unable to create incident.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleStatusUpdate = async (incident) => {
    const newStatus = incident.status === 'OPEN' ? 'RESOLVED' : 'OPEN'

    setError('')
    setSuccess('')
    setActionId(incident.id)

    try {
      const response = await fetch(`${API}/${incident.id}`, {
        method: 'PUT',
        headers: getHeaders(true),
        body: JSON.stringify({ status: newStatus }),
      })

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || `Update failed (${response.status})`)
      }

      setSuccess(`Incident #${incident.id} updated to ${newStatus}.`)
      await loadIncidents()
    } catch (err) {
      setError(err.message || 'Unable to update incident.')
    } finally {
      setActionId(null)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to delete incident #${id}?`)) {
      return
    }

    setError('')
    setSuccess('')
    setActionId(id)

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      })

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || `Delete failed (${response.status})`)
      }

      setSuccess(`Incident #${id} deleted successfully.`)
      await loadIncidents()
    } catch (err) {
      setError(err.message || 'Unable to delete incident.')
    } finally {
      setActionId(null)
    }
  }

  const severityStyle = (severity) => {
    const styles = {
      LOW: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      MEDIUM: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      HIGH: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      CRITICAL: 'bg-red-500/10 text-red-400 border-red-500/20',
    }

    return styles[severity] || styles.MEDIUM
  }

  const formatDate = (date) => {
    if (!date) return '-'

    const parsed = new Date(date)

    return Number.isNaN(parsed.getTime())
      ? date
      : parsed.toLocaleString()
  }

  const openCount = incidents.filter((item) => item.status === 'OPEN').length
  const resolvedCount = incidents.filter((item) => item.status === 'RESOLVED').length
  const criticalCount = incidents.filter((item) => item.severity === 'CRITICAL').length

  return (
    <div className="min-h-screen bg-[#080e1b] text-white p-5 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
          <div>
            <p className="text-cyan-400 text-sm font-semibold tracking-wider mb-2">
              SYSTEM MONITORING
            </p>

            <h1 className="text-3xl md:text-4xl font-bold">
              Incident Management
            </h1>

            <p className="text-gray-400 mt-2">
              Create, monitor and manage system incidents.
            </p>
          </div>

          <button
            onClick={loadIncidents}
            disabled={loading}
            className="px-5 py-3 rounded-xl border border-white/10 bg-[#111a2b] hover:bg-[#1a2940] text-gray-200 transition-colors disabled:opacity-50"
          >
            ↻ Refresh Incidents
          </button>
        </div>

        {error && (
          <div className="mb-5 rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-red-400">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-5 rounded-xl bg-green-500/10 border border-green-500/20 p-4 text-green-400">
            {success}
          </div>
        )}

        {/* Statistics */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          {[
            { label: 'Total Incidents', value: incidents.length, icon: '⚠️' },
            { label: 'Open Incidents', value: openCount, icon: '🔴' },
            { label: 'Resolved', value: resolvedCount, icon: '✅' },
            { label: 'Critical', value: criticalCount, icon: '🚨' },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-[#111a2b] border border-white/[0.07] rounded-2xl p-6"
            >
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-400">{item.label}</p>
                <span className="text-2xl">{item.icon}</span>
              </div>

              <p className="text-3xl font-bold mt-4">{item.value}</p>
            </div>
          ))}

        </div>

        {/* Create Incident */}

        <div className="bg-[#111a2b] border border-white/[0.07] rounded-2xl p-6 md:p-8 mb-8">

          <div className="mb-6">
            <h2 className="text-xl font-bold">Create New Incident</h2>
            <p className="text-sm text-gray-500 mt-1">
              Register a new system incident.
            </p>
          </div>

          <form onSubmit={handleCreate} className="space-y-5">

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Incident Title
              </label>

              <input
                type="text"
                required
                maxLength={255}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Enter incident title"
                className="w-full bg-[#080e1b] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-cyan-400 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Description
              </label>

              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the incident..."
                className="w-full bg-[#080e1b] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-cyan-400 transition-colors resize-y"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Severity
                </label>

                <select
                  value={form.severity}
                  onChange={(e) => setForm({ ...form, severity: e.target.value })}
                  className="w-full bg-[#080e1b] border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-400"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                  <option value="CRITICAL">CRITICAL</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Related Log ID
                </label>

                <input
                  type="number"
                  min="1"
                  required
                  value={form.relatedLogId}
                  onChange={(e) => setForm({ ...form, relatedLogId: e.target.value })}
                  placeholder="Enter existing log ID"
                  className="w-full bg-[#080e1b] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none focus:border-cyan-400"
                />
              </div>

            </div>

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-[#07111e] font-bold transition-colors disabled:opacity-50"
            >
              {submitting ? 'Creating Incident...' : '+ Create Incident'}
            </button>

          </form>
        </div>

        {/* Incident List */}

        <div className="bg-[#111a2b] border border-white/[0.07] rounded-2xl overflow-hidden">

          <div className="p-6 border-b border-white/[0.07]">
            <h2 className="text-xl font-bold">All Incidents</h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage and track reported incidents.
            </p>
          </div>

          {loading ? (
            <div className="p-10 text-center text-gray-400">
              Loading incidents...
            </div>
          ) : incidents.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-4xl mb-4">📭</div>
              <p className="text-gray-300 font-semibold">No incidents found</p>
              <p className="text-sm text-gray-500 mt-2">
                Create your first incident using the form above.
              </p>
            </div>
          ) : (

            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[850px]">

                <thead className="bg-[#17243a] text-gray-400 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-4">ID</th>
                    <th className="px-5 py-4">Title</th>
                    <th className="px-5 py-4">Severity</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Log ID</th>
                    <th className="px-5 py-4">Created At</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {incidents.map((incident) => (
                    <tr
                      key={incident.id}
                      className="border-b border-white/[0.05] hover:bg-white/[0.025] transition-colors"
                    >
                      <td className="px-5 py-4">
                        <Link
                          to={`/incidents/${incident.id}`}
                          className="text-cyan-400 hover:text-cyan-300 font-semibold"
                        >
                          #{incident.id}
                        </Link>
                      </td>

                      <td className="px-5 py-4 text-gray-200 font-medium">
                        {incident.title}
                      </td>

                      <td className="px-5 py-4">
                        <span className={`text-xs px-3 py-1.5 rounded-full border ${severityStyle(incident.severity)}`}>
                          {incident.severity}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className={`text-xs px-3 py-1.5 rounded-full border ${
                          incident.status === 'OPEN'
                            ? 'bg-red-500/10 text-red-400 border-red-500/20'
                            : 'bg-green-500/10 text-green-400 border-green-500/20'
                        }`}>
                          {incident.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-400">
                        {incident.relatedLogId ?? '-'}
                      </td>

                      <td className="px-5 py-4 text-gray-400 text-sm">
                        {formatDate(incident.createdAt)}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">

                          <button
                            onClick={() => handleStatusUpdate(incident)}
                            disabled={actionId !== null}
                            className="px-3 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 text-xs font-semibold disabled:opacity-50"
                          >
                            {actionId === incident.id
                              ? 'Please wait...'
                              : incident.status === 'OPEN'
                                ? 'Resolve'
                                : 'Reopen'}
                          </button>

                          <button
                            onClick={() => handleDelete(incident.id)}
                            disabled={actionId !== null}
                            className="px-3 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs font-semibold disabled:opacity-50"
                          >
                            Delete
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>

        <div className="text-center text-xs text-gray-600 mt-8">
          Log Sentinel · Incident Management System
        </div>

      </div>
    </div>
  )
}

export default Incidents