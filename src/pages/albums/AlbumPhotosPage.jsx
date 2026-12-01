import { Link, useParams } from "react-router-dom";
import PhotoGallery from "./PhotoGallery";
import DataState from "../../components/Feedback/DataState";
import useResource from "../../hooks/useResource";
import { useAuth } from "../../context/AuthContext";
import "./AlbumPhotosPage.css";

export default function AlbumPhotosPage() {
  const { albumId } = useParams();
  const { user } = useAuth();
  const { items: albums, loading, error, retry } = useResource("albums", { id: albumId, userId: user.id }, "Album");
  const album = albums[0];
  const albumsPath = `/users/${user.username}/albums`;

  return (
    <section>
      <Link className="back-link" to={albumsPath}>
        Back to albums
      </Link>
      <DataState
        loading={loading}
        error={error}
        onRetry={retry}
        isEmpty={!album}
        emptyTitle="Album not found"
        emptyHint="It may have been deleted, or it isn't one of your albums."
      >
        {album && (
          <>
            <div className="page-head">
              <h1>{album.title}</h1>
            </div>
            <PhotoGallery key={album.id} albumId={album.id} />
          </>
        )}
      </DataState>
    </section>
  );
}
