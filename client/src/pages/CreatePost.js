import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreatePost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Tech');
  const [imageUrl, setImageUrl] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/posts', 
        { title, content, category, imageUrl },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating post');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '2rem auto' }}>
      <h2>Create New Article</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" required value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', marginBottom: '1rem' }} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', marginBottom: '1rem' }}>
          <option value="Tech">Tech</option>
          <option value="Lifestyle">Lifestyle</option>
          <option value="Education">Education</option>
        </select>
        <input type="text" placeholder="Image URL (optional)" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} style={{ width: '100%', marginBottom: '1rem' }} />
        <textarea placeholder="Content" required value={content} onChange={(e) => setContent(e.target.value)} style={{ width: '100%', height: '150px', marginBottom: '1rem' }} />
        <button type="submit">Publish</button>
      </form>
    </div>
  );
}

export default CreatePost;