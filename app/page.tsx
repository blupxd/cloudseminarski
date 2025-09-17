"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Dumbbell, Lock, Mail } from "lucide-react"

export default function Home() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const handleLogin = async () => {
    setLoading(true)
    setError("")
    const res = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) })
    if (res.ok) {
      router.push("/admin")
    } else {
      const j = await res.json().catch(() => ({}))
      setError(j.error || "Greška pri prijavi")
    }
    setLoading(false)
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#f0f5ff] to-white">
      <div className="w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="size-12 rounded-full bg-blue-100 flex items-center justify-center mb-3 shadow-sm">
            <Dumbbell className="size-6 text-blue-700" />
          </div>
          <h1 className="text-2xl font-bold">Gym Admin</h1>
          <p className="text-gray-500 text-sm">Prijava za administratore</p>
        </div>
        <div className="bg-white border rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-2 border rounded p-2 mb-3 focus-within:ring-2 focus-within:ring-blue-500">
            <Mail className="size-4 text-gray-500" />
            <input type="text" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="outline-none w-full" />
          </div>
          <div className="flex items-center gap-2 border rounded p-2 mb-4 focus-within:ring-2 focus-within:ring-blue-500">
            <Lock className="size-4 text-gray-500" />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Lozinka" className="outline-none w-full" />
          </div>
          <button onClick={handleLogin} disabled={loading} className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white w-full p-2 rounded-md font-semibold shadow-sm">{loading ? "Prijava..." : "Prijavi se"}</button>
          {error && <div className="text-red-500 text-sm mt-3 text-center">{error}</div>}
        </div>
      </div>
    </div>
  )
}
            