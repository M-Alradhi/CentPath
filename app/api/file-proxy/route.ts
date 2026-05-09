import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  return NextResponse.json(
    { error: "هذا المسار لم يعد مستخدماً. الملفات تُقدَّم مباشرة من Firebase Storage." },
    { status: 410 }
  )
}
