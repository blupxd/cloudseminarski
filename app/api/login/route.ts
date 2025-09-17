import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function POST(request: Request) {
  const { email, password } = await request.json()
  if (!email || !password) return NextResponse.json({ error: "Nedostaju podaci" }, { status: 400 })
  let user = await prisma.user.findUnique({ where: { email } })
  if (!user && email === "admin" && password === "admin") {
    const hash = await bcrypt.hash("admin", 10)
    user = await prisma.user.create({ data: { email: "admin", password: hash } })
  }
  if (!user) return NextResponse.json({ error: "Nepostojeći korisnik" }, { status: 401 })
  const ok = await bcrypt.compare(password, user.password)
  if (!ok) return NextResponse.json({ error: "Pogrešna lozinka" }, { status: 401 })
  const res = NextResponse.json({ ok: true })
  res.cookies.set({ name: "admin", value: "1", httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" })
  return res
}
