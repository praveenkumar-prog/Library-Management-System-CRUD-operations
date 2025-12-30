// const API_URL = "http://localhost:3000/books";
// window.onload = () => {
//   loadBooks();
// };

// async function addBook() {
//   const title = document.getElementById("title").value;
//   const author = document.getElementById("author").value;
//   const isbn = document.getElementById("isbn").value;
//   const copies = document.getElementById("copies").value;

//   if (!title || !author || !isbn || !copies) {
//     alert("All fields are required");
//     return;
//   }

//   try {
//     const res = await fetch(API_URL, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         title,
//         author,
//         isbn,
//         copies: Number(copies)
//       })
//     });

//     const data = await res.json();
//     console.log("POST RESPONSE:", data);

//     if (!res.ok) {
//       alert("Failed to add book");
//       return;
//     }

//     clearForm();
//     loadBooks();

//   } catch (err) {
//     console.error("ADD BOOK ERROR:", err);
//     alert("Server error");
//   }
// }

// async function loadBooks() {
//   try {
//     const res = await fetch(API_URL);
//     const books = await res.json();

//     const tableBody = document.getElementById("bookTable");
//     tableBody.innerHTML = "";

//     if (books.length === 0) {
//       tableBody.innerHTML = `
//         <tr>
//           <td colspan="4">No books available</td>
//         </tr>
//       `;
//       return;
//     }

//     books.forEach(book => {
//       const row = document.createElement("tr");

//       row.innerHTML = `
//         <td>${book.title}</td>
//         <td>${book.author}</td>
//         <td>${book.isbn}</td>
//         <td>${book.copies}</td>
//       `;

//       tableBody.appendChild(row);
//     });

//   } catch (err) {
//     console.error("LOAD BOOKS ERROR:", err);
//   }
// }


// function clearForm() {
//   document.getElementById("title").value = "";
//   document.getElementById("author").value = "";
//   document.getElementById("isbn").value = "";
//   document.getElementById("copies").value = "";
// }
const API_URL = "http://localhost:3000/books";

// Load books when page opens
window.onload = () => {
  loadBooks();
};

// ➕ ADD BOOK
async function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const isbn = document.getElementById("isbn").value;
  const copies = document.getElementById("copies").value;

  if (!title || !author || !isbn || !copies) {
    alert("All fields are required");
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        author,
        isbn,
        copies: Number(copies)
      })
    });

    if (!res.ok) {
      alert("Failed to add book");
      return;
    }

    clearForm();
    loadBooks();

  } catch (err) {
    console.error("ADD BOOK ERROR:", err);
    alert("Server error");
  }
}

// 📚 LOAD BOOKS
async function loadBooks() {
  try {
    const res = await fetch(API_URL);
    const books = await res.json();

    const tableBody = document.getElementById("bookTable");
    tableBody.innerHTML = "";

    if (books.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="5">No books available</td>
        </tr>
      `;
      return;
    }

    books.forEach(book => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${book.title}</td>
        <td>${book.author}</td>
        <td>${book.isbn}</td>
        <td>${book.copies}</td>
        <td>
          <button class="delete-btn"
                  onclick="deleteBook('${book.id}')">
            Delete
          </button>
        </td>
      `;

      tableBody.appendChild(row);
    });

  } catch (err) {
    console.error("LOAD BOOKS ERROR:", err);
  }
}

// ❌ DELETE BOOK
async function deleteBook(id) {
  if (!confirm("Are you sure you want to delete this book?")) {
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!res.ok) {
      alert("Failed to delete book");
      return;
    }

    loadBooks();

  } catch (err) {
    console.error("DELETE BOOK ERROR:", err);
    alert("Server error");
  }
}

// 🧹 CLEAR FORM
function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("isbn").value = "";
  document.getElementById("copies").value = "";
}
