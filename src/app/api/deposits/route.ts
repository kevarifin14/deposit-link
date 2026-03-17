import { NextRequest, NextResponse } from "next/server";
import { runMoonpayCommand } from "@/lib/moonpay";
import { saveDeposit, getDeposits } from "@/lib/deposits";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, wallet, token, chain } = body;

    if (!name || !wallet || !token || !chain) {
      return NextResponse.json(
        { error: "Missing required fields: name, wallet, token, chain" },
        { status: 400 }
      );
    }

    const result = runMoonpayCommand(
      `deposit create --name "${name}" --wallet "${wallet}" --token "${token}" --chain "${chain}" --json`
    ) as Record<string, unknown>;

    // Store the deposit ID locally
    const depositId = result.id as string;
    if (depositId) {
      saveDeposit({
        id: depositId,
        name,
        wallet,
        token,
        chain,
        createdAt: new Date().toISOString(),
      });
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    const err = error as { message?: string };
    return NextResponse.json(
      { error: err.message || "Failed to create deposit" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const deposits = getDeposits();
    return NextResponse.json(deposits);
  } catch (error: unknown) {
    const err = error as { message?: string };
    return NextResponse.json(
      { error: err.message || "Failed to fetch deposits" },
      { status: 500 }
    );
  }
}
