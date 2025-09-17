export async function getMembers() {
  const r = await fetch('/api/members', { cache: 'no-store' })
  if (!r.ok) throw new Error('Greška')
  return r.json()
}
export async function addMember(data: { ime: string; prezime: string; email: string; termini: number }) {
  const r = await fetch('/api/members', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
  if (!r.ok) throw new Error('Greška')
  return r.json()
}
export async function decrementTermini(id: number) {
  const r = await fetch(`/api/members/${id}/decrement`, { method: 'POST' })
  if (!r.ok) throw new Error('Greška')
  return r.json()
}
export async function addTermini(id: number, count: number) {
  const r = await fetch(`/api/members/${id}/add`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ count }) })
  if (!r.ok) throw new Error('Greška')
  return r.json()
}
export async function updateMember(id: number, data: Partial<{ ime: string; prezime: string; email: string }>) {
  const r = await fetch(`/api/members/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
  if (!r.ok) throw new Error('Greška')
  return r.json()
}
export async function deleteMember(id: number) {
  const r = await fetch(`/api/members/${id}`, { method: 'DELETE' })
  if (!r.ok) throw new Error('Greška')
  return r.json()
}
