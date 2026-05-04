import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

const AuthContext = createContext(null)

const TOKEN_KEY = 'ewya_token'
const USER_KEY = 'ewya_user'
const REMEMBER_KEY = 'ewya_remember'
const CLIENT_USERS_KEY = 'ewya_client_users'
const PLAN_BY_EMAIL_KEY = 'ewya_plan_by_email'

function loadStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function loadClientUsers() {
  try {
    const raw = localStorage.getItem(CLIENT_USERS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveClientUsers(users) {
  localStorage.setItem(CLIENT_USERS_KEY, JSON.stringify(users))
}

function loadPlanMap() {
  try {
    const raw = localStorage.getItem(PLAN_BY_EMAIL_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function savePlanMap(map) {
  localStorage.setItem(PLAN_BY_EMAIL_KEY, JSON.stringify(map))
}

function planForEmail(email) {
  if (!email) return null
  const map = loadPlanMap()
  return map[email] || null
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadStoredUser())
  const [token, setToken] = useState(
    () => (typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null),
  )
  const [activePlan, setActivePlan] = useState(() => {
    const u = loadStoredUser()
    return u?.role === 'client' && u?.email ? planForEmail(u.email) : null
  })

  useEffect(() => {
    if (user?.role === 'client' && user.email) {
      setActivePlan(planForEmail(user.email))
    } else if (!user || user.role !== 'client') {
      setActivePlan(null)
    }
  }, [user])

  const persistSession = useCallback((fakeJwt, nextUser, remember) => {
    localStorage.setItem(TOKEN_KEY, fakeJwt)
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
    localStorage.setItem(REMEMBER_KEY, remember ? '1' : '0')
    setToken(fakeJwt)
    setUser(nextUser)
  }, [])

  const loginStaff = useCallback((email, password, role) => {
    const fakeJwt = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(
      JSON.stringify({ sub: email, role, iat: Date.now() }),
    )}.signature`
    const nextUser = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      email,
      role,
      name:
        role === 'admin'
          ? 'Dr. Admin'
          : role === 'receptionist'
            ? 'Priya Sharma'
            : 'Client User',
    }
    persistSession(fakeJwt, nextUser, true)
    return nextUser
  }, [persistSession])

  const registerClient = useCallback(
    (name, email, password) => {
      const users = loadClientUsers()
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error('This email is already registered.')
      }
      users.push({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role: 'client',
      })
      saveClientUsers(users)
      const fakeJwt = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(
        JSON.stringify({ sub: email, role: 'client', iat: Date.now() }),
      )}.signature`
      const nextUser = {
        id: crypto.randomUUID?.() ?? String(Date.now()),
        email: email.trim().toLowerCase(),
        role: 'client',
        name: name.trim(),
      }
      persistSession(fakeJwt, nextUser, true)
      return nextUser
    },
    [persistSession],
  )

  const loginClient = useCallback(
    (email, password, rememberMe) => {
      const users = loadClientUsers()
      const normalized = email.trim().toLowerCase()
      const found = users.find(
        (u) => u.email === normalized && u.password === password,
      )
      if (!found) {
        throw new Error('Invalid email or password.')
      }
      const fakeJwt = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.${btoa(
        JSON.stringify({ sub: normalized, role: 'client', iat: Date.now() }),
      )}.signature`
      const nextUser = {
        id: crypto.randomUUID?.() ?? String(Date.now()),
        email: normalized,
        role: 'client',
        name: found.name,
      }
      persistSession(fakeJwt, nextUser, Boolean(rememberMe))
      setActivePlan(planForEmail(normalized))
      return nextUser
    },
    [persistSession],
  )

  const completePurchase = useCallback(
    (plan) => {
      if (!user?.email || user.role !== 'client') return
      const map = loadPlanMap()
      map[user.email] = {
        ...plan,
        purchasedAt: new Date().toISOString(),
      }
      savePlanMap(map)
      setActivePlan(map[user.email])
    },
    [user],
  )

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    localStorage.removeItem(REMEMBER_KEY)
    setToken(null)
    setUser(null)
    setActivePlan(null)
  }, [])

    const login = loginStaff

  const value = useMemo(
    () => ({
      user,
      token,
      activePlan,
      isAuthenticated: Boolean(user && token),
      login,
      loginStaff,
      loginClient,
      registerClient,
      completePurchase,
      logout,
      hasActivePlan: Boolean(activePlan),
    }),
    [
      user,
      token,
      activePlan,
      login,
      loginStaff,
      loginClient,
      registerClient,
      completePurchase,
      logout,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
