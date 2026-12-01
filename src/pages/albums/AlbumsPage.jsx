import AlbumCard from "./AlbumCard";
import QuickAddForm from "../../components/Form/QuickAddForm";
import SearchBar from "../../components/SearchBar/SearchBar";
import DataState from "../../components/Feedback/DataState";
import useResource from "../../hooks/useResource";
import useQueryParam from "../../hooks/useQueryParam";
import { useAuth } from "../../context/AuthContext";
import { matchesQuery } from "../../utils/filters";
import "./AlbumsPage.css";

export default function AlbumsPage() {
  const { user } = useAuth();
  const { items: albums, loading, error, retry, add, update, remove } = useResource("albums", { userId: user.id }, "Album");
  const [query, setQuery] = useQueryParam("q", "");
  const visibleAlbums = albums.filter((album) => matchesQuery(album, query));

  return (
    <section>
      <div className="page-head">
        <h1>Albums</h1>
      </div>

      <QuickAddForm
        label="New album"
        placeholder="Name your album"
        buttonText="Create album"
        onAdd={(title) => add({ userId: user.id, title })}
      />

      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
      </div>

      <DataState
        loading={loading}
        error={error}
        onRetry={retry}
        isEmpty={albums.length === 0}
        emptyTitle="No albums yet"
        emptyHint="Create an album above, then add photos to it."
      >
        {visibleAlbums.length === 0 ? (
          <p className="no-match">No albums match your search.</p>
        ) : (
          <ul className="album-grid">
            {visibleAlbums.map((album) => (
              <AlbumCard
                key={album.id}
                album={album}
                to={`/users/${user.username}/albums/${album.id}`}
                onSaveTitle={(item, title) => update(item.id, { title })}
                onDelete={(item) => remove(item.id, "photos")}
              />
            ))}
          </ul>
        )}
      </DataState>
    </section>
  );
}
