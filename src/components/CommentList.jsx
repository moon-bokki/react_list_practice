import CommentForm from './CommentForm.jsx';

// 댓글 영역: 기존 댓글 목록 + 댓글 입력창을 함께 보여준다.
function CommentList({ comments, onAddComment }) {
  return (
    <div className="comment-box">
      <p className="comment-title">댓글 {comments.length}</p>

      {comments.length > 0 && (
        <ul className="comment-list">
          {comments.map((comment) => (
            <li key={comment.id} className="comment">
              <span className="comment-username">@{comment.username}</span>
              <span className="comment-text">{comment.text}</span>
            </li>
          ))}
        </ul>
      )}

      <CommentForm onSubmit={onAddComment} />
    </div>
  );
}

export default CommentList;
