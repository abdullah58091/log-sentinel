import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API = '/api/incidents'

function Incidents() {
    const [incidents, setIncidents] = useState([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const [form, setForm] = useState({
        title: '',
        description: '',
        severity: 'MEDIUM',
        relatedLogId: '',
    })

    const token = localStorage.getItem('token')

    const headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
    }

    const loadIncidents = async () => {
        try {
            setError('')

            const response = await fetch(API, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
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

    const handleCreate = async (e) => {
        e.preventDefault()

        setSubmitting(true)
        setError('')
        setSuccess('')

        try {
            const response = await fetch(API, {
                method: 'POST',
                headers,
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
        const newStatus =
            incident.status === 'OPEN' ? 'RESOLVED' : 'OPEN'

        setError('')
        setSuccess('')

        try {
            const response = await fetch(`${API}/${incident.id}`, {
                method: 'PUT',
                headers,
                body: JSON.stringify({
                    status: newStatus,
                }),
            })

            if (!response.ok) {
                const message = await response.text()
                throw new Error(message || `Update failed (${response.status})`)
            }

            setSuccess(`Incident #${incident.id} updated to ${newStatus}.`)
            await loadIncidents()
        } catch (err) {
            setError(err.message || 'Unable to update incident.')
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm(`Are you sure you want to delete incident #${id}?`)) {
            return
        }

        setError('')
        setSuccess('')

        try {
            const response = await fetch(`${API}/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            if (!response.ok) {
                const message = await response.text()
                throw new Error(message || `Delete failed (${response.status})`)
            }

            setSuccess(`Incident #${id} deleted successfully.`)
            await loadIncidents()
        } catch (err) {
            setError(err.message || 'Unable to delete incident.')
        }
    }

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">

            <div className="max-w-7xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Incident Management
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Create, monitor and manage system incidents.
                    </p>
                </div>

                {error && (
                    <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="mb-5 rounded-lg bg-green-100 p-4 text-green-700">
                        {success}
                    </div>
                )}

                {/* Create Incident Form */}

                <div className="mb-8 rounded-xl bg-white p-6 shadow">

                    <h2 className="mb-5 text-xl font-bold text-gray-800">
                        Create New Incident
                    </h2>

                    <form onSubmit={handleCreate} className="space-y-4">

                        <div>
                            <label className="mb-1 block font-medium text-gray-700">
                                Incident Title
                            </label>

                            <input
                                type="text"
                                required
                                maxLength={255}
                                value={form.title}
                                onChange={(e) =>
                                    setForm({ ...form, title: e.target.value })
                                }
                                placeholder="Enter incident title"
                                className="w-full rounded-lg border p-3"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block font-medium text-gray-700">
                                Description
                            </label>

                            <textarea
                                required
                                value={form.description}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        description: e.target.value,
                                    })
                                }
                                placeholder="Describe the incident"
                                rows="3"
                                className="w-full rounded-lg border p-3"
                            />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">

                            <div>
                                <label className="mb-1 block font-medium text-gray-700">
                                    Severity
                                </label>

                                <select
                                    value={form.severity}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            severity: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-lg border p-3"
                                >
                                    <option value="LOW">LOW</option>
                                    <option value="MEDIUM">MEDIUM</option>
                                    <option value="HIGH">HIGH</option>
                                    <option value="CRITICAL">CRITICAL</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-1 block font-medium text-gray-700">
                                    Related Log ID
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    required
                                    value={form.relatedLogId}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            relatedLogId: e.target.value,
                                        })
                                    }
                                    placeholder="Enter existing log ID"
                                    className="w-full rounded-lg border p-3"
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {submitting ? 'Creating...' : 'Create Incident'}
                        </button>

                    </form>
                </div>

                {/* Incident List */}

                <div className="rounded-xl bg-white p-6 shadow">

                    <div className="mb-5 flex items-center justify-between">

                        <h2 className="text-xl font-bold text-gray-800">
                            All Incidents
                        </h2>

                        <button
                            onClick={loadIncidents}
                            className="rounded-lg bg-gray-800 px-4 py-2 text-white hover:bg-gray-700"
                        >
                            Refresh
                        </button>

                    </div>

                    {loading ? (
                        <p className="py-8 text-gray-500">
                            Loading incidents...
                        </p>
                    ) : incidents.length === 0 ? (
                        <p className="py-8 text-gray-500">
                            No incidents available yet.
                        </p>
                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-gray-800 text-white">

                                    <tr>
                                        <th className="px-4 py-3">ID</th>
                                        <th className="px-4 py-3">Title</th>
                                        <th className="px-4 py-3">Severity</th>
                                        <th className="px-4 py-3">Status</th>
                                        <th className="px-4 py-3">Log ID</th>
                                        <th className="px-4 py-3">Created At</th>
                                        <th className="px-4 py-3">Actions</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {incidents.map((incident) => (

                                        <tr
                                            key={incident.id}
                                            className="border-b hover:bg-gray-50"
                                        >

                                            <td className="px-4 py-4">
                                                <Link
                                                    to={`/incidents/${incident.id}`}
                                                    className="font-semibold text-blue-600 hover:underline"
                                                >
                                                    {incident.id}
                                                </Link>
                                            </td>

                                            <td className="px-4 py-4 font-medium">
                                                {incident.title}
                                            </td>

                                            <td className="px-4 py-4">
                                                {incident.severity}
                                            </td>

                                            <td className="px-4 py-4">
                                                <span className={`rounded-full px-3 py-1 text-sm font-medium ${
                                                    incident.status === 'OPEN'
                                                        ? 'bg-red-100 text-red-700'
                                                        : 'bg-green-100 text-green-700'
                                                }`}>
                                                    {incident.status}
                                                </span>
                                            </td>

                                            <td className="px-4 py-4">
                                                {incident.relatedLogId}
                                            </td>

                                            <td className="px-4 py-4">
                                                {incident.createdAt
                                                    ? new Date(incident.createdAt).toLocaleString()
                                                    : '-'}
                                            </td>

                                            <td className="px-4 py-4">

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => handleStatusUpdate(incident)}
                                                        className="rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                                                    >
                                                        {incident.status === 'OPEN'
                                                            ? 'Resolve'
                                                            : 'Reopen'}
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(incident.id)}
                                                        className="rounded bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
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

            </div>

        </div>
    )
}

export default Incidents