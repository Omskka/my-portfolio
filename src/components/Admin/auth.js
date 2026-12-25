import { initializeApp } from 'firebase/app'
import {
    getAuth,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
} from 'firebase/auth'

const firebaseConfig = {
    apiKey: 'AIzaSyCOrpTCE8f2QI3CW2IzS4VrUkYgh3Ipipk',
    authDomain: 'personal-website-536df.firebaseapp.com',
    projectId: 'personal-website-536df',
    appId: '1:185793717133:web:18ef4a347f3862ec0d13c4',
}

const hasFirebaseConfig = Object.values(firebaseConfig).every(Boolean)
const adminUid = '3ZoFyQHvQXPqTv5u3TPVNXyvkHL2'
const firebaseApp = hasFirebaseConfig ? initializeApp(firebaseConfig) : null
const auth = firebaseApp ? getAuth(firebaseApp) : null

export function getAuthSetupError() {
    if (!hasFirebaseConfig || !adminUid) {
        return 'Firebase admin authentication is not configured.'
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
