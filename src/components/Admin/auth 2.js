// DEMO AUTH, NOT SECURE.
// A static site (GitHub Pages) has no server, so this only hides the admin UI.
// Anyone can read this password in the built JavaScript.
// To make it real, replace the three functions below with Supabase/Firebase auth.
// The rest of the app only calls login(), logout() and isLoggedIn().

const SESSION_KEY = 'portfolio-admin-session'
const DEMO_PASSWORD = 'changeme' // <- change this

export async function login(password) {
    await new Promise((resolve) => setTimeout(resolve, 400)) // mimics a network call
    if (password === DEMO_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, '1')
        return true
    }
    return false
}

export function logout() {
    sessionStorage.removeItem(SESSION_KEY)
}

export function isLoggedIn() {
    return sessionStorage.getItem(SESSION_KEY) === '1'
}
