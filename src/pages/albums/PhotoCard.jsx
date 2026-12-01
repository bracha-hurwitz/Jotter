import { useState } from "react";
import DeleteButton from "../../components/DeleteButton";
import "./PhotoCard.css";

export default function PhotoCard({ photo, onOpen, onEdit, onDelete }) {
  const [broken, setBroken] = useState(false);

  return (
    <li className="photo-card">
      <button type="button" className="photo-frame" onClick={onOpen}>
        {broken ? (
          <span className="photo-missing">Image unavailable</span>
        ) : (
          <img src={photo.url} alt={photo.title} onError={() => setBroken(true)} />
        )}
      </button>
      <p className="photo-title">{photo.title}</p>
      <div className="row-actions">
        <button type="button" className="btn btn-ghost" onClick={onEdit}>
          Edit
        </button>
        <DeleteButton onConfirm={() => onDelete(photo)} />
      </div>
    </li>
  );
}
