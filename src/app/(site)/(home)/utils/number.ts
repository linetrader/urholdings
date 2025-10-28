export const formatNumber = (
  n: number,
  decimals = 0,
  locale: string = "ko-KR"
): string =>
  n.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
