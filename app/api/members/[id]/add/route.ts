import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import prisma from "@/lib/prisma"

export async function POST(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const c = await cookies()
  if (c.get("admin")?.value !== "1") return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  const { count } = await request.json().catch(() => ({ count: 0 }))
  const add = Number(count) || 0
  if (add <= 0) return NextResponse.json({ error: "Neispravan broj" }, { status: 400 })
  const member = await prisma.member.findUnique({ where: { id } })
  if (!member) return NextResponse.json({ error: "Not found" }, { status: 404 })
  const updated = await prisma.member.update({ where: { id }, data: { termini: (member.termini || 0) + add } })
  return NextResponse.json(updated)
}
