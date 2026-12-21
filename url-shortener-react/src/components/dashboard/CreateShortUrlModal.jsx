import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiCheck, FiCopy } from "react-icons/fi";
import api from "../../api/api";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Modal from "../ui/Modal";

const CreateShortUrlModal = ({ open, onClose, refetch }) => {
  const [loading, setLoading] = useState(false);
  const [createdShortUrl, setCreatedShortUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      originalUrl: "",
    },
    mode: "onTouched",
  });

  const handleClose = () => {
    if (loading) return;
    setCreatedShortUrl("");
    setCopied(false);
    reset();
    onClose();
  };

  const copyLink = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Short link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy automatically");
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await api.post("/api/urls/shorten", {
        originalUrl: data.originalUrl.trim(),
      });
      const fullShortUrl = `${import.meta.env.VITE_REACT_FRONT_END_URL}/linklet/${response.data.shortUrl}`;
      setCreatedShortUrl(fullShortUrl);
      await copyLink(fullShortUrl);
      reset();
      if (refetch) {
        await refetch();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to shorten URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Create a short link"
      description="Paste any valid http or https URL (up to 2,048 characters)."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Destination URL"
          id="originalUrl"
          type="url"
          placeholder="https://example.com/your-long-article"
          register={register}
          validation={{
            required: "Destination URL is required",
            maxLength: {
              value: 2048,
              message: "URL must not exceed 2,048 characters",
            },
            pattern: {
              value: /^https?:\/\/[^\s/$.?#].[^\s]*$/i,
              message: "Enter a valid URL starting with http:// or https://",
            },
          }}
          error={errors.originalUrl?.message}
        />

        <div className="flex items-center justify-end gap-2 pt-1">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={loading}
            onClick={handleClose}
          >
            Close
          </Button>
          <Button type="submit" variant="primary" size="sm" disabled={loading}>
            {loading ? "Shortening..." : "Shorten Link"}
          </Button>
        </div>
      </form>

      {createdShortUrl && (
        <div className="mt-5 rounded-lg bg-emerald-50 border border-emerald-200 p-3.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-emerald-800">
              Short link ready
            </p>
            <p className="text-sm font-mono font-semibold text-ink truncate">
              {createdShortUrl}
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => copyLink(createdShortUrl)}
            className="shrink-0"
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
          </Button>
        </div>
      )}
    </Modal>
  );
};

export default CreateShortUrlModal;
