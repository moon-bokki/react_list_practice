import { useState, useEffect } from 'react';
import { SNS_TABS, INITIAL_FEEDS } from './dummy_data.js';
import Tabs from './components/Tabs.jsx';
import FeedList from './components/FeedList.jsx';
import './App.css';

const STORAGE_KEY = 'sns-feeds';

function App() {
  const [activeTab, setActiveTab] = useState('all');
  // 댓글을 추가/수정할 수 있도록 피드 데이터를 '상태'로 관리한다.
  // 첫 실행 시 브라우저(localStorage)에 저장된 값이 있으면 그걸 불러오고, 없으면 기본 데이터를 쓴다.
  const [feeds, setFeeds] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_FEEDS;
  });

  // feeds가 바뀔 때마다 브라우저에 저장한다 → 새로고침해도 댓글이 유지됨.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(feeds));
  }, [feeds]);

  // 'all' 탭이면 전체, 아니면 카테고리가 일치하는 피드만 표시
  const visibleFeeds =
    activeTab === 'all'
      ? feeds
      : feeds.filter((feed) => feed.category === activeTab);

  // 특정 피드(feedId)에 새 댓글(text)을 추가한다.
  function handleAddComment(feedId, text) {
    setFeeds((prevFeeds) =>
      prevFeeds.map((feed) =>
        feed.id === feedId
          ? {
              ...feed,
              comments: [
                ...feed.comments,
                { id: Date.now(), username: 'me', text },
              ],
            }
          : feed
      )
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>SNS 피드</h1>
      </header>

      <Tabs tabs={SNS_TABS} activeTab={activeTab} onChange={setActiveTab} />
      <FeedList feeds={visibleFeeds} onAddComment={handleAddComment} />
    </div>
  );
}

export default App;
