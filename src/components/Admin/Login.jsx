import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAuthSetupError, login } from './auth'
import './admin.css'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [busy, setBusy] = useState(false)
    const navigate = useNavigate()
    const setupError = getAuthSetupError()

    async function handleSubmit(event) {
        event.preventDefault()
        setBusy(true)
        setError('')
        try {
            await login(email, password)
            navigate('/admin')
        } catch (loginError) {
            setError(loginError.message || 'Unable to log in. Please try again.')
        } finally {
            setBusy(false)
        }
    }

    return (
        <div className="admin-login">
            <div className="adm-star" aria-hidden="true" />
            <section className="adm-win" data-title="login.exe">
                <form className="adm-wb" onSubmit={handleSubmit}>
                    <h1 className="adm-serif adm-login-title">Welcome <em>back.</em></h1>
                    <p className="adm-meta">This area is just for Murat.</p>

                    <div className="adm-field">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="username"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="adm-field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {setupError && <p className="adm-error" role="alert">{setupError}</p>}
                    {error && <p className="adm-error" role="alert">{error}</p>}

                    <button className="adm-btn adm-btn--accent adm-full" type="submit" disabled={busy || Boolean(setupError)}>
                        {busy ? 'Signing in…' : 'Log in'}
                    </button>
                    <Link className="adm-back" to="/">← Back to site</Link>
                </form>
            </section>
        </div>
    )
}

export default Login
