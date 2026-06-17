import FeedItem from './FeedItem.jsx';

// 피드 목록: 피드 배열을 받아 FeedItem을 반복해서 그린다.
function FeedList({ feeds, onAddComment }) {
  return (
    <main className="feed-list">
      {feeds.map((feed) => (
        <FeedItem key={feed.id} feed={feed} onAddComment={onAddComment} />
      ))}
    </main>
  );
}

export default FeedList;
