import React, { useEffect, useState } from 'react';
import API from '../api';
import CreatePost from './CreatePost';

export default function Feed({ user }) {
  const [posts, setPosts] = useState([]);

  const loadPosts = async () => {
    try {
      const res = await API.get('/posts');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(()=> { loadPosts(); }, []);

  const handleNewPost = (post) => setPosts(prev => [post, ...prev]);

  const handleDelete = async (id) => {
    try {
      await API.delete(`/posts/${id}`);
      setPosts(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const currentUserId = JSON.parse(localStorage.getItem('user'))?.id;

  return (
    <div className="container">
      <aside className="sidebar">
        <div className="profile">
          <div className="avatar">R</div>
          <div className="meta">
            <div style={{fontWeight:700}}>Hello, {user?.name || 'Guest'}</div>
            <div className="small">Full Stack Developer</div>
          </div>
        </div>

        <div className="link-list">
          <a href="#">My Network</a>
          <a href="#">Jobs</a>
          <a href="#">Messaging</a>
          <a href="#">Notifications</a>
        </div>
      </aside>

      <main className="feed-column">
        {user ? <CreatePost onPostCreated={handleNewPost} /> : <div className="info">Login to create posts</div>}

        {posts.map(p => (
          <div key={p._id} className="post-card">
            <div className="post-left">
              <div className="avatar">{(p.userName || 'U').split(' ').map(x=>x[0]).join('').slice(0,2)}</div>
            </div>

            <div className="post-body">
              <div className="post-header">
                <div>
                  <div className="author">{p.userName}</div>
                  <div className="small">{new Date(p.createdAt).toLocaleString()}</div>
                </div>

                {currentUserId && p.userId === currentUserId && (
                  <div style={{display:'flex',gap:8}}>
                    <button className="action-btn" onClick={()=>handleDelete(p._id)}>Delete</button>
                  </div>
                )}
              </div>

              <div className="post-text">{p.text}</div>

              <div className="post-actions">
                <button className={`action-btn like`} onClick={()=>{ /* optional: implement like */ }}>👍 Like</button>
                <button className="action-btn" onClick={()=>{ /* optional: implement comment */ }}>💬 Comment</button>
                <button className="action-btn" onClick={()=>{ /* optional: implement share */ }}>↗︎ Share</button>
              </div>
            </div>
          </div>
        ))}
      </main>

      <aside className="right-col">
        <div className="suggest-card">
          <div style={{fontWeight:700}}>People you may know</div>
          <div className="small" style={{marginTop:8}}>Add connections to grow your network.</div>
        </div>

        <div className="suggest-card">
          <div style={{fontWeight:700}}>Tips</div>
          <div className="small" style={{marginTop:8}}>Make sure your profile is complete before submitting.</div>
        </div>
      </aside>
    </div>
  );
}
