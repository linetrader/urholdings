// 해당 상품이 중단되었으면 적립하지 않음
where: {
  status: "ACTIVE",
  startDate: { lte: day },
  endDate: { gte: day },
  product: { stoppedAt: null }, // ← 핵심
}
