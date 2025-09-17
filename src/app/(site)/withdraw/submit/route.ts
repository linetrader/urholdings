// src/app/withdraw/submit/route.ts
import { NextRequest, NextResponse } from "next/server";

const UNITS = ["KRW", "DOGE", "VAST"] as const;
type Unit = (typeof UNITS)[number];

type Body = {
  fund: string;
  unit: Unit;
  amount: number;
  bank: string;
  account: string;
  holder: string;
  fee?: number; // 선택
  receive?: number; // 선택
};

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Body | null;
  if (!body) {
    return NextResponse.json(
      { ok: false, error: "INVALID_JSON" },
      { status: 400 }
    );
  }

  const { fund, unit, amount, bank, account, holder, fee, receive } = body;

  const errors: string[] = [];
  if (!fund) errors.push("fund");
  if (!UNITS.includes(unit as Unit)) errors.push("unit");
  if (!(typeof amount === "number" && amount > 0)) errors.push("amount");
  if (!bank) errors.push("bank");
  if (!account) errors.push("account");
  if (!holder) errors.push("holder");

  if (errors.length) {
    return NextResponse.json(
      { ok: false, error: "VALIDATION", fields: errors },
      { status: 400 }
    );
  }

  const ts = Date.now();
  const requestedAt = new Date(ts).toISOString();
  const requestId =
    `WD-${ts.toString(36).toUpperCase()}-` +
    Math.random().toString(36).slice(2, 6).toUpperCase();

  const ticket = {
    requestId,
    requestedAt,
    fund,
    unit,
    amount,
    bank,
    account,
    holder,
    fee,
    receive,
    ts,
  };

  const res = NextResponse.json({ ok: true, requestId, requestedAt });

  res.cookies.set(
    "withdrawTicket",
    encodeURIComponent(JSON.stringify(ticket)),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // ✅ dev에선 false
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 10, // 10분
    }
  );

  return res;
}
