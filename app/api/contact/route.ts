import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json()

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.includes("@") ||
      message.trim().length < 10
    ) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 })
    }

    // In a real app, you might send an email or store in DB here.
    // console.log("[itles] Contact message received:", { name, email, message })

    return NextResponse.json({ ok: true, message: "Thanks! We received your message." })
  } catch {
    return NextResponse.json({ error: "Malformed request" }, { status: 400 })
  }
}
