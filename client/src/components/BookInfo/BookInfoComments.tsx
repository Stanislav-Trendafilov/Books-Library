import { useState } from "react";
import { useNavigate } from "react-router";
import styles from "./BookInfo.module.css";
import { Button } from "../Button/button";
import clsx from "clsx";
import { commentService } from "../../services/CommentService";
import { authService } from "../../services/AuthService";
import { type BookInfoProps } from "./BookInfoDetails";

export function BookInfoComments({ book }: BookInfoProps) {
  const [text, setText] = useState("");
  const navigate = useNavigate();

  return (
    <div className={styles.commentsSection}>
      <ul className={styles.commentList}>
        {book.comments.length === 0 && (
          <p className={styles.noComments}>No comments yet. Be the first!</p>
        )}
        {book.comments.map((comment) => (
          <li className={styles.commentItem}>
            <span className={styles.avatar}>{comment.user[0]}</span>
            <div className={styles.commentBody}>
              <strong className={styles.commentUser}>{comment.user} :</strong>
              <span className={styles.commentText}>{comment.text}</span>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.addComment}>
        <p className={styles.addCommentTitle}>
          <i className="fas fa-pen-to-square"></i> Add a comment
        </p>
        <form
          className={styles.submitForm}
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              await commentService.addComment({
                userId: authService.getCurrentUser().id,
                bookId: Number(book.id),
                text,
              });
              navigate(0);
              setText("");
            } catch {}
          }}
        >
          <textarea
            className={styles.textarea}
            placeholder="Write your comment..."
            rows={3}
            value={text}
            required
            onChange={(c) => setText(c.target.value)}
          />
          <Button
            className={clsx(!text && styles.disabled, styles.submitButton)}
          >
            <i className="fas fa-paper-plane"></i> Post Comment
          </Button>
        </form>
      </div>
    </div>
  );
}
