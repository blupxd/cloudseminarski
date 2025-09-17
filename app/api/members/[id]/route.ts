import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import prisma from "@/lib/prisma"

async function ensureAdmin() {
  const c = await cookies()
  return c.get("admin")?.value === "1"
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await ensureAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  const body = await req.json().catch(() => ({}))
  const { ime, prezime, email } = body as Partial<{ ime: string; prezime: string; email: string }>
  try {
    const updated = await prisma.member.update({ where: { id }, data: { ime, prezime, email } })
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: "Greška" }, { status: 400 })
  }
}

export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await ensureAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  try {
    await prisma.member.delete({ where: { id } })
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: "Greška" }, { status: 400 })
  }
}
