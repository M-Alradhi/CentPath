import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  return NextResponse.json(
    { error: "هذا المسار لم يعد مستخدماً. يتم الرفع مباشرة على Firebase Storage." },
    { status: 410 }
  )
}
