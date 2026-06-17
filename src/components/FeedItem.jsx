import CommentList from './CommentList.jsx';

// 피드 1개: 작성자/시간/본문, 그리고 댓글 목록을 표시한다.
function FeedItem({ feed, onAddComment }) {
  return (
    <article className="feed-item">
      <div className="feed-top">
        <span className="username">@{feed.author.username}</span>
        <span className="created-at">{feed.createdAt}</span>
      </div>

      <p className="content">{feed.content}</p>

      <CommentList
        comments={feed.comments}
        onAddComment={(text) => onAddComment(feed.id, text)}
      />
    </article>
  );
}

export default FeedItem;
