// 📁 app/api/orders/[orderId]/route.ts
export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireUserId } from "@/lib/auth";
import { PDFDocument, StandardFonts, rgb, PDFFont, PageSizes } from "pdf-lib";
import path from "path";
import type { PDFPage } from "pdf-lib"; // ← 추가
import fontkit from "@pdf-lib/fontkit";
import fs from "fs/promises";
import sharp from "sharp";

/** UUID 검증 */
const isUUID = (v: string): boolean =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    v
  );

/** 폰트 폭 기준 단어 줄바꿈 */
function wrapByWidth(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number
): string[] {
  const paragraphs = text.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];

  for (const p of paragraphs) {
    const raw = p.trim();
    if (raw.length === 0) {
      out.push(""); // 빈 줄 (문단 간격)
      continue;
    }

    const words = raw.split(/\s+/);
    let line = "";

    for (const w of words) {
      const candidate = line.length === 0 ? w : line + " " + w;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        line = candidate;
      } else {
        if (line.length > 0) out.push(line);

        // 너무 긴 단어 강제 쪼개기
        if (font.widthOfTextAtSize(w, size) > maxWidth) {
          let buf = "";
          for (const ch of w) {
            const cw = font.widthOfTextAtSize(buf + ch, size);
            if (cw <= maxWidth) buf += ch;
            else {
              if (buf) out.push(buf);
              buf = ch;
            }
          }
          line = buf;
        } else {
          line = w;
        }
      }
    }
    if (line.length > 0) out.push(line);
  }

  return out;
}

export async function GET(
  req: Request,
  _ctx: { params: Promise<{ orderId: string }> }
) {
  void _ctx; // 사용 처리
  // 1) 인증
  const userId = await requireUserId(req);

  // 2) orderId from query
  const url = new URL(req.url);
  const orderId = url.searchParams.get("orderId") ?? "";
  if (!isUUID(orderId)) {
    return NextResponse.json(
      { error: "INVALID_ORDER_ID", orderId },
      { status: 400 }
    );
  }

  // 3) 데이터 조회
  const o = await prisma.order.findFirst({
    where: { id: orderId, userId },
    select: {
      id: true,
      contractDate: true,
      nameSnapshot: true,
      signatureSvg: true,
      items: { select: { productNameSnapshot: true }, take: 1 },
    },
  });
  if (!o) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  // 4) PDF 생성
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);

  // 4-1) 폰트 로딩
  // 4-1) 폰트 로딩: 정적 TTF 사용, 실패해도 다운로드는 되게 처리
  let font: PDFFont;
  try {
    const fontPath = path.join(
      process.cwd(),
      "public",
      "fonts",
      "NotoSansKR-Regular.ttf"
    );
    await fs.access(fontPath); // 존재 확인
    const bytes = await fs.readFile(fontPath);
    font = await pdf.embedFont(bytes, { subset: false }); // ← CJK는 false가 안정적
  } catch (e) {
    console.error("[PDF] font load/embed error:", e);
    // 임시 폴백(한글 렌더는 틀어질 수 있으나 다운로드는 보장)
    font = await pdf.embedFont(StandardFonts.Helvetica);
  }

  // 5) 레이아웃 (PDF pt, 72pt/in)
  const A4: [number, number] = PageSizes.A4; // [595.28, 841.89]
  const margin = 48; // 페이지 여백
  const titleSize = 16; // 제목 폰트 크기
  const bodySize = 11; // 본문 폰트 크기
  const lineGap = 4; // 줄 간격(pt)
  const paraGap = 10; // 문단 간격(pt)
  const lineHeight = Math.ceil(bodySize * 1.2) + lineGap; // 권장 줄높이
  const BLACK = rgb(0, 0, 0);

  // 6) 본문 원문
  const contractText = `
본 계약은 투자자(이하 "조합원")와 김명한(이하 "업무집행자")이 상호 신뢰와 협력을 바탕으로 
「벤처투자 촉진에 관한 법률」 제19조 및 관련 법령에 의거하여 
49인 이하의 사적 투자조합(이하 "조합")을 설립하고, 
공동 출자에 따른 투자활동 및 권리·의무의 사항을 규정함을 목적으로 다음과 같이 체결한다.

제1조 (목적)
본 계약은 조합원과 업무집행자 간의 권리와 의무를 명확히 하고, 
투자조합 활동을 규정함을 목적으로 한다.

제2조 (투자금)
조합원은 최소 100만원 이상을 투자하며, 최대 한도는 없다.

제3조 (수익배분)
수익은 연 약 4~5%를 기준으로 조합원에게 배분한다.

제4조 (계약의 유효성)
본 계약은 조합원과 업무집행자가 서명함으로써 효력을 발생한다.

제5조 (기타)
기타 필요한 사항은 상호 합의 하에 정하며, 법령에 따른 권리와 의무를 따른다.

위 계약 내용을 충분히 이해하고 동의하며 서명한다.

계약 체결일: ${
    o.contractDate
      ? o.contractDate.toISOString().slice(0, 10)
      : new Date().toISOString().slice(0, 10)
  }
업무집행자(대표): 김명한
조합원: ${o.nameSnapshot ?? "(성명)"}
상품: ${o.items[0]?.productNameSnapshot ?? "(상품 없음)"}`.trim();

  // 7) 페이지 시작
  let page: PDFPage = pdf.addPage(A4);
  let { width, height } = page.getSize();
  let cursorY = height - margin;

  // 제목
  page.drawText("투자조합 가입 계약서", {
    x: margin,
    y: cursorY - titleSize,
    size: titleSize,
    font,
    color: BLACK,
  });
  cursorY -= titleSize + 20;

  // 본문 줄바꿈
  const textBoxWidth = width - margin * 2;
  const lines = wrapByWidth(contractText, font, bodySize, textBoxWidth);

  // 8) 본문 출력 + 페이지 자동 분기
  for (const ln of lines) {
    if (ln === "") {
      // 문단 간격 처리
      if (cursorY - paraGap < margin) {
        page = pdf.addPage(A4);
        ({ width, height } = page.getSize());
        cursorY = height - margin;
      }
      cursorY -= paraGap;
      continue;
    }

    // 바닥 체크
    if (cursorY - lineHeight < margin) {
      page = pdf.addPage(A4);
      ({ width, height } = page.getSize());
      cursorY = height - margin;
    }

    page.drawText(ln, {
      x: margin,
      y: cursorY - bodySize,
      size: bodySize,
      font,
      color: BLACK,
    });
    cursorY -= lineHeight;
  }

  // 9) 마지막 페이지 서명 영역 ★여기부터 교체
  const sigW = 160;
  const sigH = 60;
  const sigCaptionH = 16; // 캡션 텍스트 높이
  const sigPadding = 24; // 이미지-캡션 간격
  const sigBlockHeight = sigH + sigPadding + sigCaptionH;

  // 남은 공간이 서명 블록보다 작으면 새 페이지로 이동
  if (cursorY - sigBlockHeight < margin + 40) {
    page = pdf.addPage(A4);
    ({ width, height } = page.getSize());
    cursorY = height - margin;
  }

  // 서명 Y를 하단에 고정해 본문과 확실히 분리
  const sigY = margin + 110; // 더 내리고 싶으면 수치만 줄이세요(예: +90)

  // 대표 서명(선택)
  try {
    const ceoBytes = await fs.readFile("public/signatures/ceo.png");
    const ceoImg = await pdf.embedPng(ceoBytes);
    page.drawImage(ceoImg, {
      x: width - margin - sigW,
      y: sigY,
      width: sigW,
      height: sigH,
    });
    page.drawText("업무집행자(대표) 김명한", {
      x: width - margin - sigW,
      y: sigY - 14,
      size: 10,
      font,
      color: BLACK,
    });
  } catch {
    /* optional */
  }

  // 사용자 서명
  if (o.signatureSvg) {
    try {
      const s = o.signatureSvg.trim();
      if (s.startsWith("data:image")) {
        const base64 = s.split(",")[1] ?? "";
        const buf = Buffer.from(base64, "base64");
        const img = await pdf.embedPng(buf);
        page.drawImage(img, { x: margin, y: sigY, width: sigW, height: sigH });
      } else if (s.startsWith("<svg")) {
        const pngBuf = await sharp(Buffer.from(s)).png().toBuffer();
        const img = await pdf.embedPng(pngBuf);
        page.drawImage(img, { x: margin, y: sigY, width: sigW, height: sigH });
      } else {
        page.drawText("서명: 지원하지 않는 형식", {
          x: margin,
          y: sigY + sigH + 6,
          size: 10,
          font,
          color: BLACK,
        });
      }
    } catch {
      page.drawText("서명 이미지 처리 오류", {
        x: margin,
        y: sigY + sigH + 6,
        size: 10,
        font,
        color: BLACK,
      });
    }
  } else {
    page.drawText("서명: (등록된 서명이 없습니다)", {
      x: margin,
      y: sigY + sigH + 6,
      size: 10,
      font,
      color: BLACK,
    });
  }

  // 서명 캡션(좌측: 조합원, 우측: 대표)
  page.drawText(`조합원: ${o.nameSnapshot ?? "(성명)"}`, {
    x: margin,
    y: sigY - 14,
    size: 10,
    font,
    color: BLACK,
  });

  // 10) 응답
  const pdfBytes = await pdf.save();
  return new NextResponse(Buffer.from(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=contract-${orderId}.pdf`,
      "Cache-Control": "no-store",
    },
  });
}
