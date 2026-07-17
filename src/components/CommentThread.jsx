import { useState } from "react";

/**
 * CommentThread — the comment section under an event. Owners can post a
 * comment and reply to existing comments. State for the in-progress reply /
 * comment inputs is local to this component; committed data is lifted up via
 * onAddComment / onAddReply so it can be persisted.
 */
export default function CommentThread({ comments, onAddComment, onAddReply }) {
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  const submitReply = (commentId) => {
    if (!replyText.trim()) return;
    onAddReply(commentId, replyText.trim());
    setReplyText("");
    setReplyingTo(null);
  };

  const submitComment = () => {
    if (!commentText.trim()) return;
    onAddComment(commentName.trim() || "Anonymous owner", commentText.trim());
    setCommentText("");
  };

  return (
    <>
      <h2 style={{ fontSize: 22, marginBottom: "var(--space-4)" }}>Comments</h2>

      <div className="stack" style={{ gap: "var(--space-3)", marginBottom: "var(--space-4)" }}>
        {comments.length === 0 && (
          <p className="text-muted">No comments yet — be the first to say hello.</p>
        )}

        {comments.map((comment) => (
          <div className="card" key={comment.id}>
            <div style={{ fontFamily: "var(--font-heading)", fontWeight: "var(--font-heading-weight)", fontSize: 15 }}>
              {comment.name}
            </div>
            <div style={{ fontSize: 14 }}>{comment.text}</div>
            <button
              className="btn btn-ghost"
              style={{ paddingLeft: 0, width: "fit-content", fontSize: 12 }}
              onClick={() => {
                setReplyingTo(replyingTo === comment.id ? null : comment.id);
                setReplyText("");
              }}
            >
              Reply
            </button>

            {comment.replies.length > 0 && (
              <div className="reply-rail">
                {comment.replies.map((reply) => (
                  <div key={reply.id}>
                    <div style={{ fontFamily: "var(--font-heading)", fontWeight: "var(--font-heading-weight)", fontSize: 14 }}>
                      {reply.name}
                    </div>
                    <div style={{ fontSize: 13.5 }}>{reply.text}</div>
                  </div>
                ))}
              </div>
            )}

            {replyingTo === comment.id && (
              <div style={{ display: "flex", gap: "var(--space-2)" }}>
                <input
                  className="input"
                  placeholder="Write a reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button className="btn btn-primary" onClick={() => submitReply(comment.id)}>
                  Send
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <div className="field">
          <label>Your name</label>
          <input className="input" placeholder="Jamie Lee" value={commentName} onChange={(e) => setCommentName(e.target.value)} />
        </div>
        <div className="field">
          <label>Comment</label>
          <textarea
            className="input"
            placeholder="Ask a question or coordinate meetup details..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" style={{ alignSelf: "flex-end" }} onClick={submitComment}>
          Post comment
        </button>
      </div>
    </>
  );
}
