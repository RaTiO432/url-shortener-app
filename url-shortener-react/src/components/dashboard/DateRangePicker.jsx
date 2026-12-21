import { RANGE_OPTIONS } from "../../utils/dateRange";

const DateRangePicker = ({
  rangeKey,
  onRangeChange,
  customStart,
  customEnd,
  onCustomStartChange,
  onCustomEndChange,
  maxDate,
}) => {
  return (
    <>
      <select
        value={rangeKey}
        onChange={(event) => onRangeChange(event.target.value)}
        aria-label="Select analytics date range"
        className="px-3 py-2 text-xs font-medium rounded-lg border border-borderSubtle bg-surface text-ink outline-none focus:border-brand"
      >
        {RANGE_OPTIONS.map((option) => (
          <option key={option.id} value={option.id}>
            {option.label}
          </option>
        ))}
      </select>

      {rangeKey === "custom" && (
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={customStart}
            max={maxDate}
            onChange={(event) => onCustomStartChange(event.target.value)}
            aria-label="Start date"
            className="px-2.5 py-1.5 text-xs rounded-lg border border-borderSubtle bg-surface text-ink outline-none focus:border-brand"
          />
          <span className="text-xs text-inkSubtle">to</span>
          <input
            type="date"
            value={customEnd}
            max={maxDate}
            onChange={(event) => onCustomEndChange(event.target.value)}
            aria-label="End date"
            className="px-2.5 py-1.5 text-xs rounded-lg border border-borderSubtle bg-surface text-ink outline-none focus:border-brand"
          />
        </div>
      )}
    </>
  );
};

export default DateRangePicker;
