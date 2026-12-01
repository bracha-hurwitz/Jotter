import { useState } from "react";
import { Link } from "react-router-dom";
import InlineEditor from "../../components/Form/InlineEditor";
import DeleteButton from "../../components/DeleteButton";
import "./AlbumCard.css";

export default function AlbumCard({ album, to, onSaveTitle, onDelete }) {
  const [editing, setEditing] = useState(false);

  async function handleSave(title) {
    const saved = await onSaveTitle(album, title);
    if (saved) setEditing(false);
    return saved;
  }

  return (
    <li className="album-card">
      <span className="item-id">#{album.id}</span>
      {editing ? (
        <InlineEditor initialValue={album.title} onSave={handleSave} onCancel={() => setEditing(false)} />) : (
        <>
          <h2 className="album-title">
            <Link to={to}>{album.title}</Link>
          </h2>
          <div className="row-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setEditing(true)}>
              Rename
            </button>
            <DeleteButton onConfirm={() => onDelete(album)} />
          </div>
        </>
      )}
    </li>
  );
}
