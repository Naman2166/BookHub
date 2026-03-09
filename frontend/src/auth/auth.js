export function saveUser(user) {
  localStorage.setItem('bookhub_user', JSON.stringify(user))
}

export function getUser() {
  const raw = localStorage.getItem('bookhub_user')
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch (e) {
    return null
  }
}

export function logout() {
  localStorage.removeItem('bookhub_user')
}

