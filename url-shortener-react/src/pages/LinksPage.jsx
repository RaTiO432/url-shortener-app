import dayjs from "dayjs";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FiLink2, FiPlus } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import CreateShortUrlModal from "../components/dashboard/CreateShortUrlModal";
import DateRangePicker from "../components/dashboard/DateRangePicker";
import LinksList from "../components/dashboard/LinksList";
import Button from "../components/ui/Button";
import { useStoreContext } from "../contextApi/ContextApi";
import { useFetchMyShortUrls } from "../hooks/useQuery";
import { getDateRange } from "../utils/dateRange";

const LinksPage = () => {
  const { token } = useStoreContext();
  const [searchParams, setSearchParams] = useSearchParams();
  const [rangeKey, setRangeKey] = useState("30d");
  const [customStart, setCustomStart] = useState(
    dayjs().subtract(29, "day").format("YYYY-MM-DD")
  );
  const [customEnd, setCustomEnd] = useState(dayjs().format("YYYY-MM-DD"));
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    if (searchParams.get("create") === "true") {
      setCreateOpen(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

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
      toast.error("Could not load your links", { id: "links-error" });
    }
  };

  const {
    isLoading,
    data: myShortenUrls = [],
    refetch,
  } = useFetchMyShortUrls(token, handleQueryError);

  return (
    <div className="flex-1 bg-canvas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-ink">
              My links
            </h1>
            <p className="text-xs sm:text-sm text-inkMuted mt-0.5">
              Create, search, copy, and inspect click analytics for each link.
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

        {isLoading ? (
          <div className="bg-surface border border-borderSubtle rounded-xl p-6 space-y-4">
            <div className="h-14 rounded-lg bg-slate-100 animate-pulse" />
            <div className="h-14 rounded-lg bg-slate-100 animate-pulse" />
            <div className="h-14 rounded-lg bg-slate-100 animate-pulse" />
          </div>
        ) : myShortenUrls.length === 0 ? (
          <div className="bg-surface border border-borderSubtle rounded-xl p-10 text-center space-y-3">
            <span className="w-11 h-11 rounded-full bg-canvas border border-borderSubtle text-brand mx-auto flex items-center justify-center">
              <FiLink2 className="text-lg" />
            </span>
            <h2 className="text-base font-semibold text-ink">
              You have not created any short links yet
            </h2>
            <p className="text-xs text-inkMuted max-w-md mx-auto">
              Shorten your first URL to start tracking clicks and managing your
              links from here.
            </p>
            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => setCreateOpen(true)}
              >
                <FiPlus />
                <span>Create your first short link</span>
              </Button>
            </div>
          </div>
        ) : (
          <LinksList
            links={myShortenUrls}
            startDate={startDate}
            endDate={endDate}
            refetch={refetch}
          />
        )}
      </div>

      <CreateShortUrlModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        refetch={refetch}
      />
    </div>
  );
};

export default LinksPage;
