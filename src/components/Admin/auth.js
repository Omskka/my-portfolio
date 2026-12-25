import { initializeApp } from 'firebase/app'
import {
    getAuth,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
} from 'firebase/auth'

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const hasFirebaseConfig = Object.values(firebaseConfig).every(Boolean)
const adminUid = import.meta.env.VITE_FIREBASE_ADMIN_UID
const firebaseApp = hasFirebaseConfig ? initializeApp(firebaseConfig) : null
const auth = firebaseApp ? getAuth(firebaseApp) : null

export function getAuthSetupError() {
    if (!hasFirebaseConfig) {
        return 'Add your Firebase web app config to the VITE_FIREBASE_* environment variables.'
    }

    if (!adminUid) {
        return 'Set VITE_FIREBASE_ADMIN_UID to your Firebase Authentication user UID.'
    }

    return ''
}

export async function login(email, password) {
    const setupError = getAuthSetupError()
    if (setupError) throw new Error(setupError)

    const { user } = await signInWithEmailAndPassword(auth, email, password)
    if (user.uid !== adminUid) {
        await signOut(auth)
        throw new Error('This account is not authorized to access the admin area.')
    }

    return user
}

export function logout() {
    return auth ? signOut(auth) : Promise.resolve()
}

export function subscribeToAdminAuth(callback) {
    if (!auth || !adminUid) {
        callback(null)
        return () => {}
    }

    return onAuthStateChanged(auth, (user) => {
        if (user && user.uid !== adminUid) {
            signOut(auth).catch((error) => {
                console.error('Unable to sign out unauthorized Firebase user.', error)
            })
            callback(null)
            return
        }

        callback(user)
    })
}
