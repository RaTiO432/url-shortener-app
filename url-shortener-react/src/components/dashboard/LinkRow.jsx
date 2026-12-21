import dayjs from "dayjs";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FiBarChart2,
  FiCheck,
  FiCopy,
  FiExternalLink,
  FiTrash2,
} from "react-icons/fi";
import api from "../../api/api";
import Button from "../ui/Button";
import ConfirmDialog from "../ui/ConfirmDialog";
import Loader from "../ui/Loader";
import ClicksChart from "./ClicksChart";

const LinkRow = ({
  id,
  originalUrl,
  shortUrl,
  clickCount,
  createdDate,
  startDate,
  endDate,
  refetch,
}) => {
  const [copied, setCopied] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [analyticsData, setAnalyticsData] = useState([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const frontendBase = import.meta.env.VITE_REACT_FRONT_END_URL || "";
  const fullShortUrl = `${frontendBase}/linklet/${shortUrl}`;
  const displayDomain = frontendBase.replace(/^https?:\/\//, "");

  useEffect(() => {
    if (!analyticsOpen) return;

    let active = true;
    const loadAnalytics = async () => {
      setAnalyticsLoading(true);
      try {
        const response = await api.get(
          `/api/urls/analytics/${shortUrl}?startDate=${startDate}T00:00:00&endDate=${endDate}T23:59:59`
        );
        if (active) {
          const sorted = Array.isArray(response.data)
            ? [...response.data].sort((a, b) =>
                a.clickDate.localeCompare(b.clickDate)
              )
            : [];
          setAnalyticsData(sorted);
        }
      } catch (error) {
        if (active) {
          toast.error(
            error.response?.data?.message || "Failed to load link analytics"
          );
          setAnalyticsOpen(false);
        }
      } finally {
        if (active) {
          setAnalyticsLoading(false);
        }
      }
    };

    loadAnalytics();
    return () => {
      active = false;
    };
  }, [analyticsOpen, shortUrl, startDate, endDate]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullShortUrl);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy link");
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/urls/${id}`);
      toast.success("Short link deleted");
      setConfirmOpen(false);
      if (refetch) {
        await refetch();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete link");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="p-4 sm:p-5 transition-colors hover:bg-slate-50/70">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={fullShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-brand hover:text-brandHover break-all"
            >
              <span>{`${displayDomain}/linklet/${shortUrl}`}</span>
              <FiExternalLink className="text-xs shrink-0" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-borderSubtle bg-canvas text-[11px] font-medium text-inkMuted hover:text-ink hover:bg-slate-100 transition-colors"
            >
              {copied ? (
                <>
                  <FiCheck className="text-success" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <FiCopy />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-inkMuted truncate" title={originalUrl}>
            {originalUrl}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <span className="text-xs text-inkSubtle">
            {dayjs(createdDate).format("MMM DD, YYYY")}
          </span>

          <span className="px-2.5 py-1 rounded-md bg-slate-100 text-ink font-mono tabular-nums text-xs font-medium">
            {clickCount} {clickCount === 1 ? "click" : "clicks"}
          </span>

          <Button
            variant={analyticsOpen ? "accent" : "secondary"}
            size="sm"
            onClick={() => setAnalyticsOpen((prev) => !prev)}
          >
            <FiBarChart2 />
            <span>Analytics</span>
          </Button>

          <Button
            variant="danger"
            size="sm"
            aria-label="Delete link"
            onClick={() => setConfirmOpen(true)}
            className="px-2.5"
          >
            <FiTrash2 />
          </Button>
        </div>
      </div>

      {analyticsOpen && (
        <div className="mt-4 pt-4 border-t border-borderSubtle">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-xs font-semibold text-ink uppercase tracking-wider">
              Daily Clicks ({startDate} to {endDate})
            </h4>
          </div>
          {analyticsLoading ? (
            <Loader label="Loading link analytics..." />
          ) : (
            <ClicksChart graphData={analyticsData} />
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Delete short link"
        message={`Are you sure you want to delete /linklet/${shortUrl}? This action cannot be undone and its click history will be removed.`}
        confirmText="Delete link"
        loading={deleting}
      />
    </div>
  );
};

export default LinkRow;
