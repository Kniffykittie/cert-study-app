export const OWNER_EMAIL = 'sethproper40@yahoo.com'

export function isOwner(user) {
  return !!user?.email && user.email.toLowerCase() === OWNER_EMAIL
}
