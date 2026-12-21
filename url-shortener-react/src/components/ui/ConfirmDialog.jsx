import Button from "./Button";
import Modal from "./Modal";

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title = "Confirm action",
  message,
  confirmText = "Delete",
  loading = false,
}) => {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-sm text-inkMuted">{message}</p>
      <div className="flex items-center justify-end gap-2 mt-6">
        <Button variant="secondary" size="sm" disabled={loading} onClick={onClose}>
          Cancel
        </Button>
        <Button variant="dangerSolid" size="sm" disabled={loading} onClick={onConfirm}>
          {loading ? "Deleting..." : confirmText}
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
