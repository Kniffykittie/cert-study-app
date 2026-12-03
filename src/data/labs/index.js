import ccnaFundamentals from './ccna-fundamentals'
import smallOfficeNetwork from './small-office-network'
import { NETWORK_PLUS_LAB_SET } from './network-plus-fundamentals'
import { SECURITY_PLUS_LAB_SET } from './security-plus-labs'
import { NETWORK_PLUS_GUIDE_LAB_SET } from './network-plus-guide'

export const LAB_SETS = [ccnaFundamentals, smallOfficeNetwork, NETWORK_PLUS_LAB_SET, NETWORK_PLUS_GUIDE_LAB_SET, SECURITY_PLUS_LAB_SET]

export function labsForChapter(cert, chapterId) {
  return LAB_SETS.filter(s => s.cert === cert).flatMap(s => s.labs.filter(l => l.chapter === chapterId).map(l => ({ setId: s.id, ...l })))
}

export function getLabSet(setId) {
  return LAB_SETS.find(s => s.id === setId) ?? null
}

export function getLab(setId, labId) {
  const set = getLabSet(setId)
  return set?.labs.find(l => l.id === labId) ?? null
}
