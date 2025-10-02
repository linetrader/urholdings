/**
 * 서비스 레이어. 백엔드 호출부는 요청에 따라 주석 처리됨.
 * 현재는 FALLBACK만 반환.
 */
import { FALLBACK, MyOrder } from "./types";
// import { ApiResponse } from "./types";
// import { addEndOfDay, buildQuery, mapApiToRow } from "./utils";

export type FetchParams = {
  start: string;
  end: string;
  status: "전체" | MyOrder["status"];
  q: string;
};

export async function fetchMyOrders(params: FetchParams): Promise<MyOrder[]> {
  const { start, end, status, q } = params;

  // ===== 백엔드 비활성화(주석) =====
  // const qs = buildQuery({
  //   start,
  //   end: end ? addEndOfDay(end) : "",
  //   status: status !== "전체" ? status : undefined,
  //   q,
  // });
  // const res = await fetch(`/api/mypage/myorders?${qs}`, { cache: "no-store" });
  // if (!res.ok) throw new Error(`HTTP ${res.status}`);
  // const json: ApiResponse = await res.json();
  // const list = Array.isArray(json) ? json : json.items;
  // return list.map(mapApiToRow);

  // ===== 폴백 필터링 =====
  return FALLBACK.filter((row) => {
    if (status !== "전체" && row.status !== status) return false;
    const hay = `${row.product} ${row.memo ?? ""} ${row.id}`.toLowerCase();
    if (q && !hay.includes(q.toLowerCase())) return false;
    if (start && row.datetime.replace(" ", "T") < start) return false;
    if (
      end &&
      row.datetime.replace(" ", "T") >
        (end.includes("T") ? end : `${end}T23:59`)
    )
      return false;
    return true;
  });
}
