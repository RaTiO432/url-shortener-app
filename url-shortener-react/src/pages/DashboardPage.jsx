import dayjs from "dayjs";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiPlus } from "react-icons/fi";
import ClicksChart from "../components/dashboard/ClicksChart";
import CreateShortUrlModal from "../components/dashboard/CreateShortUrlModal";
import DateRangePicker from "../components/dashboard/DateRangePicker";
import Button from "../components/ui/Button";
import { useStoreContext } from "../contextApi/ContextApi";
import {
  useFetchMyShortUrls,
  useFetchTotalClicks,
} from "../hooks/useQuery";
import { getDateRange, RANGE_OPTIONS } from "../utils/dateRange";

const DashboardPage = () => {
  const { token } = useStoreContext();
  const [rangeKey, setRangeKey] = useState("30d");
  const [customStart, setCustomStart] = useState(
    dayjs().subtract(29, "day").format("YYYY-MM-DD")
  );
  const [customEnd, setCustomEnd] = useState(dayjs().format("YYYY-MM-DD"));
  const [createOpen, setCreateOpen] = useState(false);

  const { startDate, endDate, today } = useMemo(
    () => getDateRange(rangeKey, customStart, customEnd),
    [rangeKey, customStart, customEnd]
  );

  const invalidRange = Boolean(startDate && endDate && startDate > endDate);

  const handleRangeChange = (nextKey) => {
    setRangeKey(nextKey);
    if (nextKey === "custom") {
      setCustomStart(startDate);
      setCustomEnd(endDate);
    }
  };

  const handleQueryError = (error) => {
    if (error?.response?.status !== 401) {
      toast.error("Could not load dashboard data", { id: "dashboard-error" });
    }
  };

  const {
    isLoading: linksLoading,
    data: myShortenUrls = [],
    refetch: refetchLinks,
  } = useFetchMyShortUrls(token, handleQueryError);

  const {
    isLoading: clicksLoading,
    isFetching: clicksFetching,
    data: totalClicks = [],
    refetch: refetchClicks,
  } = useFetchTotalClicks(token, startDate, endDate, handleQueryError);

  const refreshDashboard = async () => {
    await Promise.all([refetchLinks(), refetchClicks()]);
  };

  const totalClicksInRange = useMemo(() => {
    return totalClicks.reduce((sum, item) => sum + item.count, 0);
  }, [totalClicks]);

  const topLink = useMemo(() => {
    if (myShortenUrls.length === 0) return null;
    return myShortenUrls.reduce((best, current) =>
      current.clickCount > best.clickCount ? current : best
    );
  }, [myShortenUrls]);

  return (
    <div className="flex-1 bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">
              Overview
            </h1>
            <p className="text-xs sm:text-sm text-inkMuted mt-0.5">
              Monitor your daily click performance across shortened links.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <DateRangePicker
              rangeKey={rangeKey}
              onRangeChange={handleRangeChange}
              customStart={customStart}
              customEnd={customEnd}
              onCustomStartChange={setCustomStart}
              onCustomEndChange={setCustomEnd}
              maxDate={today}
            />

            <Button
              variant="accent"
              size="md"
              onClick={() => setCreateOpen(true)}
            >
              <FiPlus />
              <span>Create short URL</span>
            </Button>
          </div>
        </div>

        {invalidRange && (
          <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-danger">
            Start date must be on or before end date.
          </div>
        )}

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-surface border border-borderSubtle rounded-xl p-5">
            <p className="text-xs font-medium text-inkMuted">
              Total clicks ({RANGE_OPTIONS.find((r) => r.id === rangeKey)?.label})
            </p>
            {clicksLoading ? (
              <div className="h-8 w-20 bg-slate-100 rounded animate-pulse mt-1.5" />
            ) : (
              <p className="font-mono tabular-nums text-2xl font-bold text-ink mt-1.5">
                {totalClicksInRange}
              </p>
            )}
          </div>

          <div className="bg-surface border border-borderSubtle rounded-xl p-5">
            <p className="text-xs font-medium text-inkMuted">Active links</p>
            {linksLoading ? (
              <div className="h-8 w-16 bg-slate-100 rounded animate-pulse mt-1.5" />
            ) : (
              <p className="font-mono tabular-nums text-2xl font-bold text-ink mt-1.5">
                {myShortenUrls.length}
              </p>
            )}
          </div>

          <div className="bg-surface border border-borderSubtle rounded-xl p-5">
            <p className="text-xs font-medium text-inkMuted">Top performing link</p>
            {linksLoading ? (
              <div className="h-8 w-32 bg-slate-100 rounded animate-pulse mt-1.5" />
            ) : topLink ? (
              <div className="mt-1.5 flex items-baseline justify-between gap-2">
                <p className="font-mono text-base font-bold text-brand truncate">
                  /linklet/{topLink.shortUrl}
                </p>
                <span className="font-mono text-xs text-inkMuted shrink-0">
                  {topLink.clickCount} clicks
                </span>
              </div>
            ) : (
              <p className="font-mono text-sm font-medium text-inkSubtle mt-2">
                No links yet
              </p>
            )}
          </div>
        </div>

        <div className="bg-surface border border-borderSubtle rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-ink">
                Clicks over time
              </h2>
              <p className="text-xs text-inkMuted">
                {startDate} to {endDate}
              </p>
            </div>
            {clicksFetching && !clicksLoading && (
              <span className="text-xs text-inkSubtle">Updating...</span>
            )}
          </div>

          {clicksLoading ? (
            <div className="h-56 rounded-lg bg-slate-100 animate-pulse" />
          ) : (
            <ClicksChart graphData={totalClicks} />
          )}
        </div>
      </div>

      <CreateShortUrlModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        refetch={refreshDashboard}
      />
    </div>
  );
};

export default DashboardPage;
