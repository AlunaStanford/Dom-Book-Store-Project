document.addEventListener('DOMContentLoaded', () => {
  const bookList = document.getElementById('bookList');
  const addButton = document.querySelector('.btn-primary');
  const titleInput = document.getElementById('book-title');
  const authorInput = document.getElementById('book-author');
  const publisherInput = document.getElementById('publisher');

  const API_URL = 'https://bookstore-api-six.vercel.app/api/books';

  // Fetch and display books
  async function fetchBooks() {
    try {
      const res = await fetch(API_URL);
      const books = await res.json();
      renderBooks(books);
    } catch (err) {
      console.error('Error fetching books:', err);
    }
  }

  // Render books to table
  function renderBooks(books) {
    bookList.innerHTML = ''; // clear table

    books.forEach(book => {
      const row = document.createElement('tr');

      row.innerHTML = `
  <td data-label="Title">${book.title}</td>
  <td data-label="Author">${book.author}</td>
  <td data-label="Publisher">${book.publisher}</td>
  <td data-label="Action">
        <button class="delete-btn" data-id="${book.id}">Delete</button>
      </td>
    `;

//   <td data-label="Action"><button class="delete-btn">Delete</button></td> Took this out since it was causing issues with the delete functionality
// `;
      bookList.appendChild(row);
    });

    // Attach delete handlers
    document.querySelectorAll('.delete-btn').forEach(button => {
      button.addEventListener('click', async (e) => {
        const bookId = e.target.dataset.id;
        await deleteBook(bookId);
        fetchBooks();
      });
    });
  }

  // Add a new book
  async function addBook(book) {
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(book)
      });
    } catch (err) {
      console.error('Error adding book:', err);
    }
  }

  // Delete a book
  async function deleteBook(id) {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    } catch (err) {
      console.error('Error deleting book:', err);
    }
  }

  // Handle form submission
  addButton.addEventListener('click', async (e) => {
    e.preventDefault();

    const newBook = {
      title: titleInput.value.trim(),
      author: authorInput.value.trim(),
      publisher: publisherInput.value.trim()
    };

    if (!newBook.title || !newBook.author || !newBook.publisher) {
      alert('Please fill in all fields');
      return;
    }
    //add book to API
    await addBook(newBook);
// Create and append new row to the table
// const bookList = document.getElementById('bookList'); got rid of this line since bookList is already defined above
const row = document.createElement('tr');

row.innerHTML = `
  <td>${newBook.title}</td>
  <td>${newBook.author}</td>
  <td>${newBook.publisher}</td>
  <td><button class="delete-btn">Delete</button></td>
`;
// Add delete functionality
row.querySelector('.delete-btn').addEventListener('click', async () => {
  // Optional: alert('Deleting from frontend only');
  row.remove(); // Remove from DOM
  // Could also re-fetch list if needed
});

bookList.appendChild(row);

    // Clear inputs
    titleInput.value = '';
    authorInput.value = '';
    publisherInput.value = '';
  });

  // Initial load
  fetchBooks();
});

