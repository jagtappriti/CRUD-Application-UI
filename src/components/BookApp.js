import React, { useState, useEffect } from "react";
import { Plus, BookOpen, Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import { API_BASE_URL } from "../config";
import "./BookApp.css";

export default function BookApp() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/getAll`);
      if (res.ok) {
        const data = await res.json();
        setBooks(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const addBook = async () => {
    if (!title || !author) {
      Swal.fire("Error", "Both fields are required!", "error");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/addBook`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author }),
      });

      if (res.ok) {
        Swal.fire("Success", "Book added successfully!", "success");
        setTitle("");
        setAuthor("");
        loadBooks();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteBook = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/delete/${id}`, {
        method: "DELETE",
      });

      if (res.ok || res.status === 204) {
        Swal.fire("Deleted!", "Book deleted successfully!", "success");
        loadBooks();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <div className="header">
          <BookOpen size={34} className="icon" />
          <h1>Book Management</h1>
        </div>

        <div className="input-section">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter Book Title"
          />
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter Author Name"
          />

          <button onClick={addBook} className="add-btn">
            <Plus size={18} /> Add Book
          </button>
        </div>

        <h2 className="list-title">Book List</h2>

        <div className="book-list">
          {books.length === 0 ? (
            <p className="empty">No books available</p>
          ) : (
            books.map((b) => (
              <div key={b.id} className="book-item">
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.author}</p>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteBook(b.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
