import { useState } from "react";
import { NavLink } from "react-router-dom";
import PostDetail from "./PostDetail";
import PostForm from "./PostForm";
import Modal from "../../components/Modal/Modal";
import SearchBar from "../../components/SearchBar/SearchBar";
import DataState from "../../components/Feedback/DataState";
import useResource from "../../hooks/useResource";
import useQueryParam from "../../hooks/useQueryParam";
import { useAuth } from "../../context/AuthContext";
import { matchesQuery } from "../../utils/filters";
import "./PostsPage.css";

export default function PostsPage({ scope }) {
  const { user } = useAuth();
  const params = scope === "mine" ? { userId: user.id } : { _expand: "user" };
  const { items: posts, loading, error, retry, add, update, remove } = useResource("posts", params, "Post");

  const [query, setQuery] = useQueryParam("q", "");
  const [selectedId, setSelectedId] = useQueryParam("selected", "");
  const [editor, setEditor] = useState(null); 

  const visiblePosts = posts.filter((post) => matchesQuery(post, query));
  const selectedPost = posts.find((post) => String(post.id) === selectedId);
  const base = `/users/${user.username}/posts`;

  function authorOf(post) {
    if (post.userId === user.id) return "you";
    return post.user ? post.user.name : `user ${post.userId}`;
  }

  async function handleSave(values) {
    const fields = { title: values.title.trim(), body: values.body.trim() };
    if (editor === "new") {
      const created = await add({ userId: user.id, ...fields });
      if (created) {
        setEditor(null);
        setSelectedId(String(created.id));
      }
    } else {
      const updated = await update(selectedPost.id, fields);
      if (updated) setEditor(null);
    }
  }

  async function handleDelete(post) {
    const deleted = await remove(post.id);
    if (deleted) setSelectedId("");
  }

  return (
    <section>
      <div className="page-head">
        <h1>{scope === "mine" ? "My posts" : "All posts"}</h1>
        <nav className="tabs">
          <NavLink to={base} end className={({ isActive }) => `tab${isActive ? " is-active" : ""}`}>
            My posts
          </NavLink>
          <NavLink to={`${base}/all`} className={({ isActive }) => `tab${isActive ? " is-active" : ""}`}>
            All posts
          </NavLink>
        </nav>
      </div>

      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <button type="button" className="btn btn-primary" onClick={() => setEditor("new")}>
          New post
        </button>
      </div>

      <DataState
        loading={loading}
        error={error}
        onRetry={retry}
        isEmpty={posts.length === 0}
        emptyTitle="No posts yet"
        emptyHint="Write the first one with “New post”."
      >
        <div className="posts-layout">
          {visiblePosts.length === 0 ? (
            <p className="no-match">No posts match your search.</p>
          ) : (
            <ul className="post-list">
              {visiblePosts.map((post) => {
                const isSelected = String(post.id) === selectedId;
                return (
                  <li key={post.id}>
                    <button
                      type="button"
                      className={`post-row${isSelected ? " is-selected" : ""}`}
                      onClick={() => setSelectedId(String(post.id))}
                    >
                      <span className="item-id">#{post.id}</span>
                      <span className="post-row-title">{post.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="post-panel">
            {selectedPost ? (
              <PostDetail
                key={selectedPost.id}
                post={selectedPost}
                authorName={authorOf(selectedPost)}
                isOwner={selectedPost.userId === user.id}
                onEdit={() => setEditor("edit")}
                onDelete={handleDelete}
              />
            ) : (
              <p className="state">Choose a post from the list to read it here.</p>
            )}
          </div>
        </div>
      </DataState>

      {editor && (
        <Modal title={editor === "new" ? "New post" : "Edit post"} onClose={() => setEditor(null)}>
          <PostForm
            initial={editor === "edit" ? { title: selectedPost.title, body: selectedPost.body } : undefined}
            submitLabel={editor === "new" ? "Publish post" : "Save changes"}
            onSubmit={handleSave}
            onCancel={() => setEditor(null)}
          />
        </Modal>
      )}
    </section>
  );
}
