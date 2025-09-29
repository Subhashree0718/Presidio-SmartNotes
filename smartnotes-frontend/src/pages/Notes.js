import React, { useEffect, useState, useCallback } from 'react';
import API, { setToken } from '../services/api';
import toast from 'react-hot-toast';
import './Notes.css'; 
function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);

  const fetchNotes = useCallback(async () => {
    try {
      const res = await API.get('/notes');
      setNotes(res.data);
    } catch (err) {
      toast.error('Could not fetch notes.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    setToken(token);
    fetchNotes();
  }, [fetchNotes]);

  const handleCreateNote = async e => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      return toast.error('Title and content cannot be empty.');
    }
    setIsCreating(true);
    try {
      const response = await API.post('/notes', { title, content, tags: [] });
      const newNote = response.data;
      setTitle('');
      setContent('');
      toast.success('Note created successfully!');
      setNotes(prevNotes => [newNote, ...prevNotes]);   
    } catch (err) {
      toast.error('Failed to create note.');
      console.error(err);
    } finally {
      setIsCreating(false);
    }
  };
  return (
    <div className="notes-page">
      <h1 className="notes-header">My Notes</h1>    
      <div className="create-note-card">
        <form onSubmit={handleCreateNote} className="create-note-form">
          <input
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="create-note-input"
          />
          <textarea
            placeholder="Take a note..."
            value={content}
            onChange={e => setContent(e.target.value)}
            className="create-note-textarea"
            rows="3"
          />
          <button type="submit" className="create-note-button" disabled={isCreating}>
            {isCreating ? 'Adding...' : 'Add Note'}
          </button>
        </form>
      </div>
      {isLoading ? (
        <p className="status-text">Loading notes...</p>
      ) : notes.length > 0 ? (
        <ul className="notes-list">
          {notes.map(note => (
            <li key={note.id} className="note-item">
              <h3 className="note-title">{note.title}</h3>
              <p className="note-content">{note.content}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="status-text">No notes found. Create your first one!</p>
      )}
    </div>
  );
}
export default Notes;