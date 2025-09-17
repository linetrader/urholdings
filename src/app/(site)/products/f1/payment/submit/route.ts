import { NextResponse, type NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type");
    console.log("Content-Type:", contentType);

    const formData = await req.formData();

    const amount = formData.get("amount");
    const product = formData.get("product");

    console.log("POST 받은 값:", { amount, product });

    if (!amount || !product) {
      return NextResponse.json(
        { error: "amount 또는 product 누락", amount, product },
        { status: 400 }
      );
    }

    // NextRequest 타입이므로 nextUrl 사용 가능
    const res = NextResponse.redirect(
      `${req.nextUrl.origin}/products/f1/payment`
    );
    res.cookies.set("amount", amount.toString());
    res.cookies.set("product", product.toString());

    return res;
  } catch (err) {
    console.error("POST 처리 중 에러:", err);
    return NextResponse.json({ error: "서버 에러" }, { status: 500 });
  }
}
