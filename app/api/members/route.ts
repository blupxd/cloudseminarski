import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import prisma from "@/lib/prisma"

async function isAdmin() {
  const c = await cookies()
  return c.get("admin")?.value === "1"
}

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const members = await prisma.member.findMany({ orderBy: { id: "desc" } })
  return NextResponse.json(members)
}

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const { ime, prezime, email, termini } = await request.json()
  if (!ime || !prezime || !email || typeof termini !== "number") return NextResponse.json({ error: "Neispravni podaci" }, { status: 400 })
  const created = await prisma.member.create({ data: { ime, prezime, email, termini } })
  return NextResponse.json(created, { status: 201 })
}
