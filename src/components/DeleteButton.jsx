import { useState } from "react";
import "./DeleteButton.css";

export default function DeleteButton({ onConfirm, label = "Delete" }) {
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);

  async function confirmDelete() {
    setBusy(true);
    await onConfirm();
    setBusy(false);
    setAsking(false);
  }

  if (!asking) {
    return (
      <button type="button" className="btn btn-ghost btn-danger" onClick={() => setAsking(true)}>
        {label}
      </button>
    );
  }
  return (
    <span className="confirm-inline">
      <span>Delete for good?</span>
      <button type="button" className="btn btn-danger-solid" disabled={busy} onClick={confirmDelete}>
        {busy ? "Deleting…" : "Yes, delete"}
      </button>
      <button type="button" className="btn btn-ghost" disabled={busy} onClick={() => setAsking(false)}>
        Keep
      </button>
    </span>
  );
}
