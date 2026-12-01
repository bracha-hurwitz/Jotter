import { useState } from "react";
import DataState from "../../components/Feedback/DataState";
import DeleteButton from "../../components/DeleteButton";
import CommentForm from "./CommentForm";
import useResource from "../../hooks/useResource";
import { useAuth } from "../../context/AuthContext";
import "./CommentsSection.css";

export default function CommentsSection({ postId }) {
  const { user } = useAuth();
  const { items: comments, loading, error, retry, add, update, remove } = useResource("comments", { postId }, "Comment");
  const [editingId, setEditingId] = useState(null);

  function handleAdd(values) {
    return add({ postId, userId: user.id, name: values.name.trim(), email: user.email, body: values.body.trim() });
  }

  async function handleUpdate(comment, values) {
    const updated = await update(comment.id, { name: values.name.trim(), body: values.body.trim() });
    if (updated) setEditingId(null);
    return updated;
  }

  return (
    <section className="comments">
      <h3>Comments</h3>
      <DataState
        loading={loading}
        error={error}
        onRetry={retry}
        isEmpty={comments.length === 0}
        emptyTitle="No comments yet"
        emptyHint="Be the first to reply."
      >
        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id} className="comment">
              {editingId === comment.id ? (
                <CommentForm
                  initial={{ name: comment.name, body: comment.body }}
                  submitLabel="Save comment"
                  onSubmit={(values) => handleUpdate(comment, values)}
                  onCancel={() => setEditingId(null)}
                />
              ) : (
                <>
                  <h4>{comment.name}</h4>
                  <p className="comment-author">{comment.email}</p>
                  <p>{comment.body}</p>
                  {comment.userId === user.id && (
                    <div className="row-actions">
                      <button type="button" className="btn btn-ghost" onClick={() => setEditingId(comment.id)}>
                        Edit
                      </button>
                      <DeleteButton onConfirm={() => remove(comment.id)} />
                    </div>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      </DataState>
      <h3>Add a comment</h3>
      <CommentForm submitLabel="Post comment" clearOnSuccess onSubmit={handleAdd} />
    </section>
  );
}
