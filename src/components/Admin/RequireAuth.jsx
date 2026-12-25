import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { subscribeToAdminAuth } from './auth'

function RequireAuth({ children }) {
    const [user, setUser] = useState(undefined)

    useEffect(() => subscribeToAdminAuth(setUser), [])

    if (user === undefined) {
        return <div className="admin-login" role="status">Checking admin access…</div>
    }

    return user ? children : <Navigate to="/admin/login" replace />
}

export default RequireAuth
