import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import './Dashboard.css'

function Layout() {
    return (
        <div className="ls-app">
            <Navbar />

            <div className="ls-body">
                <Sidebar />

                <main className="ls-main">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default Layout