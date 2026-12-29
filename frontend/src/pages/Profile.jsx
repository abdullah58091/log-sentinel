import { useEffect, useState } from 'react'

function Profile() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token')

        if (!token) {
          throw new Error('Authentication required. Please login again.')
        }

        const response = await fetch('/api/profile', {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!response.ok) {
          throw new Error(
            response.status === 401
              ? 'Your session has expired. Please login again.'
              : 'Failed to fetch profile information.'
          )
        }

        const data = await response.json()
        setProfile(data)
      } catch (err) {
        setError(err.message || 'Unable to load profile.')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [])

  const getInitials = (username) => {
    if (!username) return 'U'

    return username
      .split(' ')
      .map((word) => word[0])
      .join('')
      .substring(0, 2)
      .toUpperCase()
  }

  const profileFields = [
    {
      label: 'User ID',
      value: profile?.id ?? 'N/A',
      icon: '🆔',
    },
    {
      label: 'Username',
      value: profile?.username ?? 'N/A',
      icon: '👤',
    },
    {
      label: 'Email Address',
      value: profile?.email ?? 'N/A',
      icon: '✉️',
    },
    {
      label: 'Account Role',
      value: profile?.role ?? 'N/A',
      icon: '🛡️',
    },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080e1b] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-gray-400 text-sm">
            Loading your profile...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#080e1b] p-6 md:p-10">
        <div className="max-w-3xl mx-auto mt-10 bg-red-500/10 border border-red-500/20 rounded-2xl p-8">
          <h2 className="text-xl font-semibold text-red-400">
            Unable to Load Profile
          </h2>

          <p className="text-gray-400 mt-3">
            {error}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#080e1b] text-white p-5 md:p-8 lg:p-10">

      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}

        <div className="mb-8">
          <p className="text-cyan-400 text-sm font-medium mb-2">
            ACCOUNT MANAGEMENT
          </p>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            My Profile
          </h1>

          <p className="text-gray-400 mt-2">
            View your personal information and account details.
          </p>
        </div>

        {/* Profile Header */}

        <div className="relative overflow-hidden bg-gradient-to-r from-[#111e35] to-[#102b3e] border border-white/10 rounded-2xl p-6 md:p-8 mb-8">

          <div className="absolute -right-16 -top-24 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl" />

          <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6">

            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-3xl font-bold shadow-lg shadow-cyan-500/20">
              {getInitials(profile?.username)}
            </div>

            <div className="text-center sm:text-left flex-1">

              <h2 className="text-2xl font-bold">
                {profile?.username || 'User'}
              </h2>

              <p className="text-gray-400 mt-2">
                {profile?.email || 'No email available'}
              </p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-4">

                <span className="px-4 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-semibold">
                  {profile?.role || 'USER'}
                </span>

                <span className="px-4 py-1.5 rounded-full bg-green-400/10 border border-green-400/20 text-green-400 text-xs font-semibold">
                  ● Account Loaded
                </span>

              </div>

            </div>

          </div>
        </div>

        {/* Account Information */}

        <div className="mb-5">

          <h2 className="text-xl font-semibold">
            Account Information
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Your registered account details.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          {profileFields.map((field) => (
            <div
              key={field.label}
              className="group bg-[#111a2b] border border-white/[0.07] rounded-2xl p-6 hover:border-cyan-400/30 hover:bg-[#142238] transition-all duration-300"
            >

              <div className="flex items-center justify-between mb-5">

                <span className="text-2xl">
                  {field.icon}
                </span>

                <span className="text-xs text-gray-500 uppercase tracking-wider">
                  Account Detail
                </span>

              </div>

              <p className="text-sm text-gray-400 mb-2">
                {field.label}
              </p>

              <p className="text-lg font-semibold text-gray-100 break-all">
                {field.value}
              </p>

            </div>
          ))}

        </div>

        {/* Security Information */}

        <div className="mt-8 bg-[#111a2b] border border-white/[0.07] rounded-2xl p-6 md:p-7">

          <div className="flex items-start gap-4">

            <div className="w-12 h-12 shrink-0 rounded-xl bg-cyan-400/10 flex items-center justify-center text-xl">
              🔐
            </div>

            <div>

              <h3 className="text-lg font-semibold">
                Account Security
              </h3>

              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                Your account is protected by Log Sentinel authentication.
                Always keep your login credentials private and log out
                when using a shared device.
              </p>

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="mt-8 text-center text-xs text-gray-600">
          Log Sentinel · AI-Powered Log Analysis & Incident Management
        </div>

      </div>

    </div>
  )
}

export default Profile