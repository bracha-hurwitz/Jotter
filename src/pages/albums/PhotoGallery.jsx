import { useState } from "react";
import PhotoCard from "./PhotoCard";
import PhotoForm from "./PhotoForm";
import Modal from "../../components/Modal/Modal";
import DataState from "../../components/Feedback/DataState";
import useResource from "../../hooks/useResource";
import "./PhotoGallery.css";

const PHOTOS_PER_STEP = 8;

export default function PhotoGallery({ albumId }) {
  const params = { albumId, _sort: "id", _order: "desc" };
  const { items: photos, loading, error, hasMore, retry, loadMore, add, update, remove } = useResource(
    "photos",
    params,
    "Photo",
    PHOTOS_PER_STEP
  );
  const [editor, setEditor] = useState(null); // null | "new" | a photo being edited
  const [viewerIndex, setViewerIndex] = useState(null);
  const viewedPhoto = viewerIndex === null ? null : photos[viewerIndex];

  async function handleSave(values) {
    const fields = { title: values.title.trim(), url: values.url.trim(), thumbnailUrl: values.url.trim() };
    const saved = editor === "new" ? await add({ albumId, ...fields }) : await update(editor.id, fields);
    if (saved) setEditor(null);
  }

  // "Next" in the viewer: at the end of the loaded photos it first fetches the next step.
  async function showNext() {
    if (viewerIndex === photos.length - 1) {
      const added = await loadMore();
      if (added === 0) return;
    }
    setViewerIndex(viewerIndex + 1);
  }

  return (
    <>
      <div className="toolbar">
        <button type="button" className="btn btn-primary" onClick={() => setEditor("new")}>
          Add photo
        </button>
      </div>

      <DataState
        loading={loading && photos.length === 0}
        error={photos.length === 0 ? error : ""}
        onRetry={retry}
        isEmpty={photos.length === 0}
        emptyTitle="This album is empty"
        emptyHint="Add a photo with the button above."
      >
        <ul className="photo-grid">
          {photos.map((photo, index) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              onOpen={() => setViewerIndex(index)}
              onEdit={() => setEditor(photo)}
              onDelete={(item) => remove(item.id)}
            />
          ))}
        </ul>
        <div className="load-more">
          {photos.length > 0 && error && <p className="form-error">{error}</p>}
          <p className="muted">Showing {photos.length} photos</p>
          {hasMore || (photos.length > 0 && error) ? (
            <button type="button" className="btn" disabled={loading} onClick={error ? retry : loadMore}>
              {loading ? "Loading…" : error ? "Try again" : "Load more photos"}
            </button>
          ) : (
            <p className="muted">That's every photo in this album.</p>
          )}
        </div>
      </DataState>

      {editor && (
        <Modal title={editor === "new" ? "Add photo" : "Edit photo"} onClose={() => setEditor(null)}>
          <PhotoForm
            initial={editor === "new" ? undefined : { title: editor.title, url: editor.url }}
            submitLabel={editor === "new" ? "Add photo" : "Save changes"}
            onSubmit={handleSave}
            onCancel={() => setEditor(null)}
          />
        </Modal>
      )}

      {viewedPhoto && (
        <Modal title={viewedPhoto.title} wide onClose={() => setViewerIndex(null)}>
          <img className="lightbox-image" src={viewedPhoto.url} alt={viewedPhoto.title} />
          <div className="row-actions lightbox-actions">
            <button type="button" className="btn" disabled={viewerIndex === 0} onClick={() => setViewerIndex(viewerIndex - 1)}>
              Previous
            </button>
            <span className="muted">
              Photo {viewerIndex + 1} of {photos.length}
              {hasMore ? "+" : ""}
            </span>
            <button type="button" className="btn" disabled={loading || (viewerIndex === photos.length - 1 && !hasMore)} onClick={showNext}>
              {loading ? "Loading…" : "Next"}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}