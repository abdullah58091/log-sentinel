import { Link } from 'react-router-dom'

function Home() {
    return (
        <div className="min-h-screen bg-[#030807] text-white">

            {/* NAVBAR */}
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-xl">
                <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-500 flex items-center justify-center">
                            <span className="text-black font-black text-xl">LS</span>
                        </div>

                        <span className="text-xl font-bold tracking-tight">
                            Log<span className="text-cyan-400">Sentinel</span>
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center gap-9 text-sm text-gray-300">
                        <a href="#features" className="hover:text-cyan-400 transition">
                            Features
                        </a>

                        <a href="#how-it-works" className="hover:text-cyan-400 transition">
                            How It Works
                        </a>

                        <a href="#technology" className="hover:text-cyan-400 transition">
                            Technology
                        </a>

                        <a href="#about" className="hover:text-cyan-400 transition">
                            About
                        </a>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            to="/login"
                            className="hidden sm:block px-6 py-2.5 rounded-full border border-white/30 hover:border-cyan-400 transition"
                        >
                            Log in
                        </Link>

                        <Link
                            to="/register"
                            className="px-6 py-2.5 rounded-full bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition"
                        >
                            Get Started
                        </Link>
                    </div>

                </nav>
            </header>


            {/* HERO SECTION */}
            <section className="relative overflow-hidden pt-36 pb-24">

                {/* Background Effects */}
                <div className="absolute inset-0 landing-glow"></div>

                <div className="absolute w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full top-10 left-1/4"></div>

                <div className="absolute w-96 h-96 bg-emerald-500/10 blur-[120px] rounded-full top-20 right-1/4"></div>

                <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-300 text-sm mb-8">

                        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>

                        AI-Powered Log Intelligence Platform

                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">

                        Take Control of Your

                        <span className="block mt-3 bg-gradient-to-r from-cyan-300 via-emerald-300 to-cyan-400 bg-clip-text text-transparent">
                            Application Logs
                        </span>

                    </h1>

                    <p className="max-w-3xl mx-auto mt-8 text-lg md:text-xl text-gray-400 leading-relaxed">

                        Monitor application logs, detect critical incidents,
                        and uncover insights with AI-powered log analysis.
                        Everything your development team needs in one platform.

                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

                        <Link
                            to="/register"
                            className="px-9 py-4 rounded-full bg-cyan-400 text-black font-bold hover:bg-cyan-300 transition shadow-lg shadow-cyan-400/20"
                        >
                            Get Started →
                        </Link>

                        <a
                            href="#features"
                            className="px-9 py-4 rounded-full border border-white/30 hover:border-cyan-400 hover:text-cyan-300 transition"
                        >
                            Explore Features
                        </a>

                    </div>

                    <p className="mt-12 text-sm text-gray-500">
                        Built for developers. Designed for reliability.
                    </p>

                </div>

            </section>


            {/* PRODUCT PREVIEW */}
            <section className="max-w-6xl mx-auto px-6 pb-28">

                <div className="rounded-2xl border border-cyan-400/20 bg-[#071411] p-3 md:p-6 shadow-2xl shadow-cyan-900/10">

                    <div className="flex items-center justify-between border-b border-white/10 pb-5 mb-6">

                        <div>
                            <p className="text-sm text-gray-400">
                                LOG SENTINEL
                            </p>

                            <h2 className="text-xl font-bold mt-1">
                                System Overview
                            </h2>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-emerald-400">
                            <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                            Platform Preview
                        </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        <div className="dashboard-card">
                            <p className="text-gray-400 text-sm">Log Monitoring</p>
                            <h3 className="text-2xl font-bold mt-3">Real-Time</h3>
                            <p className="text-cyan-400 text-sm mt-2">
                                Application log visibility
                            </p>
                        </div>

                        <div className="dashboard-card">
                            <p className="text-gray-400 text-sm">AI Analysis</p>
                            <h3 className="text-2xl font-bold mt-3">Intelligent</h3>
                            <p className="text-emerald-400 text-sm mt-2">
                                AI-assisted log insights
                            </p>
                        </div>

                        <div className="dashboard-card">
                            <p className="text-gray-400 text-sm">Incident Management</p>
                            <h3 className="text-2xl font-bold mt-3">Centralized</h3>
                            <p className="text-purple-400 text-sm mt-2">
                                Incident tracking
                            </p>
                        </div>

                    </div>

                    <div className="mt-5 rounded-xl border border-white/10 bg-black/40 p-5">

                        <div className="flex justify-between items-center mb-5">
                            <h3 className="font-semibold">
                                Platform Capabilities
                            </h3>

                            <span className="text-xs text-gray-500">
                                LOG SENTINEL
                            </span>
                        </div>

                        <div className="space-y-4">

                            {[
                                ['01', 'Log Collection', 'Collect and organize application logs'],
                                ['02', 'Log Analysis', 'Identify errors and important patterns'],
                                ['03', 'Incident Tracking', 'Manage and monitor application incidents'],
                                ['04', 'AI Insights', 'Generate AI-assisted analysis']
                            ].map((item) => (

                                <div
                                    key={item[0]}
                                    className="flex items-center gap-4 border-b border-white/5 pb-4 last:border-0"
                                >

                                    <span className="text-cyan-400 font-mono">
                                        {item[0]}
                                    </span>

                                    <div>
                                        <p className="font-medium text-sm">
                                            {item[1]}
                                        </p>

                                        <p className="text-xs text-gray-500 mt-1">
                                            {item[2]}
                                        </p>
                                    </div>

                                    <span className="ml-auto text-emerald-400">
                                        ✓
                                    </span>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </section>


            {/* FEATURES */}
            <section id="features" className="py-24 bg-[#06100e]">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-16">

                        <p className="text-cyan-400 font-semibold text-sm tracking-widest uppercase">
                            Powerful Capabilities
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold mt-4">
                            Everything You Need
                        </h2>

                        <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
                            A unified platform to monitor logs, understand errors
                            and manage application incidents.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-3 gap-6">

                        {[
                            {
                                icon: '◈',
                                title: 'Real-Time Log Monitoring',
                                description: 'Collect, organize and monitor application logs to understand system behavior.'
                            },
                            {
                                icon: '✦',
                                title: 'AI-Powered Analysis',
                                description: 'Use Gemini AI to analyze log messages and generate useful technical insights.'
                            },
                            {
                                icon: '⌘',
                                title: 'Incident Management',
                                description: 'Track application incidents, monitor their status and organize issue resolution.'
                            },
                            {
                                icon: '⌕',
                                title: 'Log Search',
                                description: 'Search and explore application logs using Elasticsearch integration.'
                            },
                            {
                                icon: '⚡',
                                title: 'Fast Access',
                                description: 'Use Redis-powered caching and token management for efficient application operations.'
                            },
                            {
                                icon: '⬡',
                                title: 'Secure Authentication',
                                description: 'Protect application resources with JWT-based authentication and access control.'
                            }
                        ].map((feature) => (

                            <div
                                key={feature.title}
                                className="feature-card"
                            >

                                <div className="text-4xl text-cyan-400 mb-6">
                                    {feature.icon}
                                </div>

                                <h3 className="text-xl font-bold mb-3">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-400 leading-relaxed text-sm">
                                    {feature.description}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* HOW IT WORKS */}
            <section id="how-it-works" className="py-24">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="text-center mb-16">

                        <p className="text-cyan-400 uppercase tracking-widest text-sm font-semibold">
                            Workflow
                        </p>

                        <h2 className="text-4xl font-bold mt-4">
                            How Log Sentinel Works
                        </h2>

                    </div>

                    <div className="grid md:grid-cols-4 gap-6">

                        {[
                            ['01', 'Collect Logs', 'Send application logs to the platform.'],
                            ['02', 'Analyze Data', 'Process and examine incoming log information.'],
                            ['03', 'Detect Issues', 'Identify errors and potential incidents.'],
                            ['04', 'Get AI Insights', 'Use AI-assisted analysis to understand issues.']
                        ].map((step) => (

                            <div
                                key={step[0]}
                                className="border-l-2 border-cyan-400 pl-5 py-3"
                            >

                                <span className="text-cyan-400 font-mono text-sm">
                                    STEP {step[0]}
                                </span>

                                <h3 className="text-xl font-bold mt-4">
                                    {step[1]}
                                </h3>

                                <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                                    {step[2]}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* TECHNOLOGY */}
            <section id="technology" className="py-24 bg-[#06100e]">

                <div className="max-w-6xl mx-auto px-6 text-center">

                    <p className="text-cyan-400 text-sm uppercase tracking-widest font-semibold">
                        Technology Stack
                    </p>

                    <h2 className="text-4xl font-bold mt-4">
                        Built With Modern Technologies
                    </h2>

                    <p className="text-gray-400 mt-5">
                        Combining reliable backend engineering with modern frontend technologies.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mt-12">

                        {[
                            'Java 21',
                            'Spring Boot',
                            'Spring Security',
                            'React',
                            'MySQL',
                            'Redis',
                            'Elasticsearch',
                            'JWT',
                            'Docker',
                            'Gemini AI'
                        ].map((technology) => (

                            <span
                                key={technology}
                                className="px-6 py-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-gray-200 hover:bg-cyan-400/10 hover:border-cyan-400 transition"
                            >
                                {technology}
                            </span>

                        ))}

                    </div>

                </div>

            </section>


            {/* CTA */}
            <section id="about" className="py-24">

                <div className="max-w-5xl mx-auto px-6 text-center">

                    <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-950/50 to-emerald-950/30 p-10 md:p-16">

                        <h2 className="text-4xl md:text-5xl font-bold">
                            Ready to Understand Your Logs?
                        </h2>

                        <p className="text-gray-400 mt-6 max-w-xl mx-auto">
                            Start exploring Log Sentinel and bring better
                            visibility to your application monitoring workflow.
                        </p>

                        <Link
                            to="/register"
                            className="inline-block mt-9 px-9 py-4 rounded-full bg-cyan-400 text-black font-bold hover:bg-cyan-300 transition"
                        >
                            Create Your Account →
                        </Link>

                    </div>

                </div>

            </section>


            {/* FOOTER */}
            <footer className="border-t border-white/10 py-8">

                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="font-bold text-lg">
                        Log<span className="text-cyan-400">Sentinel</span>
                    </p>

                  <div className="text-center">
                      <p className="text-gray-500 text-sm">
                          AI-Powered Log Analysis & Incident Management Platform
                      </p>

                      <p className="text-cyan-400 text-sm mt-2 font-semibold">
                          Developed by Mohammad Abdullah
                      </p>
                  </div>f

                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Log Sentinel
                    </p>

                </div>

            </footer>

        </div>
    )
}

export default Home