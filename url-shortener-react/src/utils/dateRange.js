import dayjs from "dayjs";

export const RANGE_OPTIONS = [
  { id: "7d", label: "Last 7 days", days: 6 },
  { id: "30d", label: "Last 30 days", days: 29 },
  { id: "90d", label: "Last 90 days", days: 89 },
  { id: "year", label: "This year", days: null },
  { id: "custom", label: "Custom range", days: null },
];

export function getDateRange(rangeKey, customStart, customEnd) {
  const today = dayjs().format("YYYY-MM-DD");

  if (rangeKey === "custom") {
    return { startDate: customStart, endDate: customEnd, today };
  }
  if (rangeKey === "year") {
    return {
      startDate: dayjs().startOf("year").format("YYYY-MM-DD"),
      endDate: today,
      today,
    };
  }
  const preset = RANGE_OPTIONS.find((item) => item.id === rangeKey);
  const daysBack = preset ? preset.days : 29;
  return {
    startDate: dayjs().subtract(daysBack, "day").format("YYYY-MM-DD"),
    endDate: today,
    today,
  };
}
