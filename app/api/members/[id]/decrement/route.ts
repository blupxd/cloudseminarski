import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import prisma from "@/lib/prisma"

export async function POST(_: Request, ctx: { params: Promise<{ id: string }> }) {
  const c = await cookies()
  if (c.get("admin")?.value !== "1") return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { id: idStr } = await ctx.params
  const id = Number(idStr)
  const member = await prisma.member.findUnique({ where: { id } })
  if (!member) return NextResponse.json({ error: "Not found" }, { status: 404 })
  const newVal = Math.max(0, (member.termini || 0) - 1)
  const updated = await prisma.member.update({ where: { id }, data: { termini: newVal } })
  return NextResponse.json(updated)
}
