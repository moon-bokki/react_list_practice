import { useState } from 'react';

// 댓글 입력창: 내가 친 글자를 기억했다가, 등록을 누르면 부모에게 전달한다.
function CommentForm({ onSubmit }) {
  const [text, setText] = useState('');

  function handleSubmit(e) {
    e.preventDefault();        // 폼 기본 동작(새로고침) 막기
    const trimmed = text.trim();
    if (!trimmed) return;      // 빈 댓글은 무시
    onSubmit(trimmed);         // 부모에게 "이 댓글 추가해줘"
    setText('');               // 입력창 비우기
  }

  return (
    <form className="comment-form" onSubmit={handleSubmit}>
      <input
        className="comment-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="댓글을 입력하세요"
      />
      <button type="submit" className="comment-submit">
        등록
      </button>
    </form>
  );
}

export default CommentForm;
