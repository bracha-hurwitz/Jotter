import { useState } from "react";
import CommentsSection from "./CommentsSection";
import DeleteButton from "../../components/DeleteButton";
import "./PostDetail.css";

export default function PostDetail({ post, authorName, isOwner, onEdit, onDelete }) {
  const [showComments, setShowComments] = useState(false);

  return (
    <article className="post-detail">
      <p className="post-meta">
        <span className="item-id">#{post.id}</span>
        <span>by {authorName}</span>
      </p>
      <h2>{post.title}</h2>
      <p className="post-body">{post.body}</p>
      <div className="row-actions">
        <button type="button" className="btn" onClick={() => setShowComments(!showComments)}>
          {showComments ? "Hide comments" : "Show comments"}
        </button>
        {isOwner && (
          <>
            <button type="button" className="btn btn-ghost" onClick={onEdit}>
              Edit post
            </button>
            <DeleteButton label="Delete post" onConfirm={() => onDelete(post)} />
          </>
        )}
      </div>
      {showComments && <CommentsSection postId={post.id} />}
    </article>
  );
}
