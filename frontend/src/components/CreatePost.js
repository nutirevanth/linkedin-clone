import React, { useState } from 'react';
import API from '../api';

export default function CreatePost({ onPostCreated }) {
  const [text, setText] = useState('');
  const [err, setErr] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return setErr('Post cannot be empty');
    try {
      const res = await API.post('/posts', { text });
      setText('');
      setErr(null);
      if (onPostCreated) onPostCreated(res.data);
    } catch (error) {
      setErr(error.response?.data?.msg || 'Could not create post');
    }
  };

  const currentUser = JSON.parse(localStorage.getItem('user')) || { name: 'You' };
  const initials = currentUser.name ? currentUser.name.split(' ').map(n => n[0]).join('').slice(0,2) : 'U';

  return (
    <div className="create-post">
      <div style={{display:'flex', gap:12}}>
        <div className="avatar" style={{width:56,height:56,fontSize:16}}>{initials}</div>
        <div style={{flex:1}}>
          <textarea value={text} onChange={e=>setText(e.target.value)} placeholder={`What's on your mind, ${currentUser.name || 'there'}?`} />
          <div className="controls" style={{marginTop:8}}>
            <div className="small">Share an update — text only</div>
            <button className="btn" onClick={handleSubmit}>Post</button>
          </div>
          {err && <div className="error">{err}</div>}
        </div>
      </div>
    </div>
  );
}
