import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import AdminClient from "./AdminClient"

export default async function AdminPage() {
  const c = await cookies()
  if (c.get("admin")?.value !== "1") redirect('/')
  return <AdminClient />
}
