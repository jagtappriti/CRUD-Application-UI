const API_BASE_URL = "http://localhost:9091/api/books";

export const getAllBooks = async () => {
  const response = await fetch(`${API_BASE_URL}`);
  return response.json();
};

export const addBook = async (book) => {
  const response = await fetch(`${API_BASE_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
  return response.json();
};
