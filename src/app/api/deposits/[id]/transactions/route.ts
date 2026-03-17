import { NextRequest, NextResponse } from "next/server";
import { runMoonpayCommand } from "@/lib/moonpay";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const result = runMoonpayCommand(
      `deposit transaction list --id "${id}" --json`
    );
    return NextResponse.json(result);
  } catch (error: unknown) {
    const err = error as { message?: string };
    return NextResponse.json(
      { error: err.message || "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}
