"use client"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { getMembers, addMember, decrementTermini, addTermini } from "@/hooks/useMembers"
import { LogOut, Dumbbell, Plus, Check, Mail, User as UserIcon } from "lucide-react"

const schema = z.object({
  ime: z.string().min(1),
  prezime: z.string().min(1),
  email: z.string().email(),
  termini: z.number().min(1)
})

type Member = { id: number; ime: string; prezime: string; email: string; termini: number }

export default function AdminClient() {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  useEffect(() => { refresh() }, [])

  async function refresh() {
    const m: Member[] = await getMembers()
    setMembers(m)
    setLoading(false)
  }

  async function logout() {
    await fetch('/api/logout', { method: 'POST' })
    window.location.href = '/'
  }

  const onSubmit = async (data: { ime: string; prezime: string; email: string; termini: number }) => {
    await addMember(data)
    await refresh()
    reset()
  }

  async function remove(id: number) {
    await fetch(`/api/members/${id}`, { method: 'DELETE' })
    await refresh()
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold text-xl">
            <Dumbbell className="size-6 text-blue-600" />
            <span>Gym Admin</span>
          </div>
          <button onClick={logout} className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-200 hover:bg-gray-50">
            <LogOut className="size-4" /> Odjava
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 grid gap-8">
        <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Dodaj člana</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <UserIcon className="size-4 text-gray-500" />
              <input {...register('ime')} placeholder="Ime" className="border border-slate-300 p-2 rounded w-full" />
            </div>
            <div className="flex items-center gap-2">
              <UserIcon className="size-4 text-gray-500" />
              <input {...register('prezime')} placeholder="Prezime" className="border border-slate-300 p-2 rounded w-full" />
            </div>
            <div className="flex items-center gap-2 sm:col-span-2">
              <Mail className="size-4 text-gray-500" />
              <input {...register('email')} placeholder="Email" className="border border-slate-300 p-2 rounded w-full" />
            </div>
            <input type="number" {...register('termini', { valueAsNumber: true })} placeholder="Termini" className="border border-slate-300 p-2 rounded w-full" />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md inline-flex items-center justify-center gap-2">
              <Plus className="size-4" /> Dodaj
            </button>
            <div className="text-red-500 text-sm sm:col-span-2 min-h-5">{Object.values(errors).map((e) => (e as { message?: string }).message).filter(Boolean).join(' ')}</div>
          </form>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Članovi</h2>
          </div>
          {loading ? (
            <div className="text-center text-gray-500">Učitavanje...</div>
          ) : (
            <div className="divide-y">
              {members.map((m) => (
                <div key={m.id} className="py-4 grid grid-cols-1 sm:grid-cols-[1fr_auto_auto_auto] items-center gap-3">
                  <div>
                    <div className="font-medium">{m.ime} {m.prezime}</div>
                    <div className="text-sm text-gray-500">{m.email}</div>
                  </div>
                  <div className="text-sm">
                    <span className="px-2 py-1 rounded bg-blue-50 text-blue-700 border border-blue-300">Termini: {m.termini}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => decrementTermini(m.id).then(refresh)} className="px-3 py-2 rounded-md border border-slate-200 hover:bg-gray-50 inline-flex items-center gap-2">
                      <Check className="size-4" /> Čekiraj
                    </button>
                    <div className="flex items-center gap-2">
                      <input id={`add-${m.id}`} type="number" min={1} defaultValue={1} className="border border-slate-300 p-2 rounded w-20" />
                      <button onClick={() => { const v = Number((document.getElementById(`add-${m.id}`) as HTMLInputElement)?.value || 1); addTermini(m.id, v).then(refresh) }} className="px-3 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white inline-flex items-center gap-2">
                        <Plus className="size-4" /> Dodaj
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <button onClick={() => remove(m.id)} className="px-3 py-2 rounded-md border border-red-300 hover:bg-red-50 text-red-600">Ukloni</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
