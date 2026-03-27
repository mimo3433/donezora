import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const readEnv = (key) => {
  const raw = import.meta.env?.[key]
  if (raw == null) return ''
  return String(raw).trim().replace(/^"(.*)"$/, '$1')
}

const firebaseConfig = {
  apiKey: readEnv('VITE_FIREBASE_API_KEY'),
  authDomain: readEnv('VITE_FIREBASE_AUTH_DOMAIN'),
  projectId: readEnv('VITE_FIREBASE_PROJECT_ID'),
  storageBucket: readEnv('VITE_FIREBASE_STORAGE_BUCKET'),
  messagingSenderId: readEnv('VITE_FIREBASE_MESSAGING_SENDER_ID'),
  appId: readEnv('VITE_FIREBASE_APP_ID'),
}

const hasRequiredKeys = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId,
)

const app = hasRequiredKeys
  ? getApps().length
    ? getApp()
    : initializeApp(firebaseConfig)
  : null

const auth = app ? getAuth(app) : null

export { auth, hasRequiredKeys }
