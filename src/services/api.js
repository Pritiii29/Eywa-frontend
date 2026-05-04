const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function healthCheck() {
  try {
    const res = await fetch(`${BASE}/health`)
    return res.ok
  } catch {
    return false
  }
}

export function getAuthHeaders(token) {
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

/** Placeholder for future upload — wire to multer endpoint */
export async function uploadFiles(_files, _clientId, token) {
  await new Promise((r) => setTimeout(r, 600))
  return { ok: true, message: 'Upload queued (demo)' }
}
