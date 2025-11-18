import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";

const BookList = ({ refresh }) => {
  const [books, setBooks] = useState([]);

  const loadBooks = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/getAll`);
      if (res.ok) {
        const data = await res.json();
        setBooks(data);
      } else {
        console.log("Failed to load books");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    loadBooks();
  }, [refresh]);

  return (
    <div style={styles.listContainer}>
      <h2 style={styles.listHeading}>Book List</h2>

      {books.length === 0 ? (
        <p style={styles.noBooks}>No books available</p>
      ) : (
        books.map((b) => (
          <div key={b.id} style={styles.card}>
            <h3 style={styles.bookTitle}>{b.title}</h3>
            <p style={styles.bookAuthor}>{b.author}</p>
          </div>
        ))
      )}
    </div>
  );
};

const styles = {
  listContainer: {
    maxWidth: "600px",
    margin: "20px auto",
    padding: "10px",
  },
  listHeading: {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "22px",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "15px",
    marginBottom: "12px",
    borderRadius: "10px",
    boxShadow: "0px 0px 8px rgba(0,0,0,0.1)",
  },
  bookTitle: {
    margin: "0px",
    fontSize: "18px",
    fontWeight: "bold",
  },
  bookAuthor: {
    margin: "5px 0 0 0",
    color: "#555",
  },
  noBooks: {
    textAlign: "center",
    color: "#777",
  },
};

export default BookList;
