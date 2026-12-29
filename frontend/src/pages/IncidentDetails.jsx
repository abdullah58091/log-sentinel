import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function IncidentDetails() {
  const { id } = useParams()

  const [incident, setIncident] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchIncident = async () => {
      try {
        setLoading(true)
        setError('')

        const token = localStorage.getItem('token')

        if (!token) {
          throw new Error('Please login to view incident details.')
        }

        const response = await fetch(`/api/incidents/${id}`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error(`Failed to fetch incident (${response.status})`)
        }

        const data = await response.json()
        setIncident(data)
      } catch (err) {
        setError(err.message || 'Unable to load incident.')
      } finally {
        setLoading(false)
      }
    }

    fetchIncident()
  }, [id])

  const getSeverityStyle = (severity) => {
    const styles = {
      LOW: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      MEDIUM: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      HIGH: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
      CRITICAL: 'bg-red-500/10 text-red-400 border-red-500/20',
    }

    return styles[severity] || styles.MEDIUM
  }

  const getStatusStyle = (status) => {
    return status === 'OPEN'
      ? 'bg-red-500/10 text-red-400 border-red-500/20'
      : 'bg-green-500/10 text-green-400 border-green-500/20'
  }

  const formatDate = (date) => {
    if (!date) return 'Not available'

    const parsed = new Date(date)

    return Number.isNaN(parsed.getTime())
      ? date
      : parsed.toLocaleString()
  }

  const detailItems = [
    { label: 'Incident ID', value: incident?.id ?? 'N/A', icon: '🆔' },
    { label: 'Related Log ID', value: incident?.relatedLogId ?? 'N/A', icon: '📄' },
    { label: 'Created At', value: formatDate(incident?.createdAt), icon: '📅' },
    { label: 'Last Updated', value: formatDate(incident?.updatedAt), icon: '🔄' },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080e1b] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin mx-auto" />
          <p className="text-gray-400 mt-4">Loading incident details...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#080e1b] p-6 md:p-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-red-400">
              Unable to Load Incident
            </h2>
            <p className="text-gray-400 mt-2">{error}</p>

            <Link
              to="/incidents"
              className="inline-block mt-5 text-cyan-400 hover:text-cyan-300"
            >
              ← Back to Incidents
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#080e1b] text-white p-5 md:p-8 lg:p-10">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-8">
          <div>
            <p className="text-cyan-400 text-sm font-semibold tracking-wider mb-2">
              INCIDENT MANAGEMENT
            </p>

            <h1 className="text-3xl md:text-4xl font-bold">
              Incident Details
            </h1>

            <p className="text-gray-400 mt-2">
              Detailed information and incident tracking.
            </p>
          </div>

          <Link
            to="/incidents"
            className="px-5 py-3 rounded-xl border border-white/10 bg-[#111a2b] hover:bg-[#1a2940] text-gray-200 transition-colors text-sm font-semibold"
          >
            ← Back to Incidents
          </Link>
        </div>

        {incident && (
          <>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#14243c] to-[#102c3d] p-6 md:p-8 mb-8">
              <div className="absolute -right-16 -top-20 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl" />

              <div className="relative">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="text-xs font-semibold text-cyan-300 bg-cyan-400/10 border border-cyan-400/20 px-3 py-1.5 rounded-full">
                    INCIDENT #{incident.id}
                  </span>

                  <span className={`text-xs font-semibold border px-3 py-1.5 rounded-full ${getSeverityStyle(incident.severity)}`}>
                    {incident.severity || 'UNKNOWN'} SEVERITY
                  </span>

                  <span className={`text-xs font-semibold border px-3 py-1.5 rounded-full ${getStatusStyle(incident.status)}`}>
                    {incident.status || 'UNKNOWN'}
                  </span>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold break-words">
                  {incident.title || 'Untitled Incident'}
                </h2>

                <p className="text-gray-400 mt-3 leading-relaxed max-w-3xl">
                  {incident.description || 'No description available.'}
                </p>
              </div>
            </div>

            <div className="mb-5">
              <h2 className="text-xl font-semibold">Incident Information</h2>
              <p className="text-sm text-gray-500 mt-1">
                Important incident identifiers and timestamps.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {detailItems.map((item) => (
                <div
                  key={item.label}
                  className="bg-[#111a2b] border border-white/[0.07] rounded-2xl p-6 hover:border-cyan-400/30 transition-colors"
                >
                  <div className="text-2xl mb-5">{item.icon}</div>

                  <p className="text-sm text-gray-400 mb-2">
                    {item.label}
                  </p>

                  <p className="text-base font-semibold text-gray-100 break-all">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-[#111a2b] border border-white/[0.07] rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-3">
                Incident Description
              </h3>

              <p className="text-gray-400 leading-7 whitespace-pre-wrap">
                {incident.description || 'No description available.'}
              </p>
            </div>
          </>
        )}

        <div className="text-center text-xs text-gray-600 mt-10">
          Log Sentinel · AI-Powered Log Analysis & Incident Management
        </div>
      </div>
    </div>
  )
}

export default IncidentDetails