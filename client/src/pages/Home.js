import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Home() {
  const [posts, setPosts] = useState([]);
  const [category, setCategory] = useState('');
  const [commentText, setCommentText] = useState({});

  const fetchPosts = async () => {
    const url = category ? `http://localhost:5000/api/posts?category=${category}` : 'http://localhost:5000/api/posts';
    const res = await axios.get(url);
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, [category]);

  const handleLike = async (id) => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Please login to like');
    await axios.put(`http://localhost:5000/api/posts/${id}/like`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchPosts();
  };

  const handleComment = async (id) => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Please login to comment');
    await axios.post(`http://localhost:5000/api/posts/${id}/comment`, { text: commentText[id] }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCommentText({ ...commentText, [id]: '' });
    fetchPosts();
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:5000/api/posts/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchPosts();
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto' }}>
      <h2>Articles</h2>
      <select onChange={(e) => setCategory(e.target.value)} value={category}>
        <option value="">All Categories</option>
        <option value="Tech">Tech</option>
        <option value="Lifestyle">Lifestyle</option>
        <option value="Education">Education</option>
      </select>

      {posts.map((post) => (
        <div key={post._id} style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
          {post.imageUrl && <img src={post.imageUrl} alt={post.title} style={{ width: '100%', maxHeight: '300px', objectFit: 'cover' }} />}
          <h3>{post.title}</h3>
          <p><strong>Category:</strong> {post.category} | <strong>Author:</strong> {post.author?.username}</p>
          <p>{post.content}</p>

          <button onClick={() => handleLike(post._id)}>❤️ Like ({post.likes?.length || 0})</button>
          <button onClick={() => handleDelete(post._id)} style={{ marginLeft: '1rem', color: 'red' }}>Delete</button>

          <h4>Comments</h4>
          {post.comments?.map((c, i) => (
            <p key={i}><strong>{c.username}:</strong> {c.text}</p>
          ))}

          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText[post._id] || ''}
            onChange={(e) => setCommentText({ ...commentText, [post._id]: e.target.value })}
          />
          <button onClick={() => handleComment(post._id)}>Post</button>
        </div>
      ))}
    </div>
  );
}

export default Home;