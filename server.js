
// process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

// const express = require('express');
// const cors = require('cors');
// const nano = require('nano');

// const app = express();
// const PORT = 3000;

// app.use(cors());
// app.use(express.json());
// app.use(express.static(__dirname));
// const couchDBUrl = "https://ruler:ruler@192.168.57.254:5984";
// const nanoInstance = nano(couchDBUrl);
// const db = nanoInstance.db.use("library_db");


// app.post('/books', async (req, res) => {
//   try {
//     const { title, author, isbn, copies } = req.body;

//     if (!title || !author || !isbn || copies === undefined) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required"
//       });
//     }
//     const docId = `lms_2_${title.replace(/\s+/g, "_")}`;

//     const bookDoc = {
//       _id: docId,
//       data: {
//         title,
//         author,
//         isbn,
//         copies: Number(copies),
//         type: "book"
//       }
//     };

//     const response = await db.insert(bookDoc);

//     res.json({
//       success: true,
//       id: response.id
//     });

//   } catch (err) {
//     console.error("ADD BOOK ERROR:", err);   
//     if (err.statusCode === 409) {
//       return res.status(409).json({
//         success: false,
//         message: "Book with same title already exists"
//       });
//     }

//     res.status(500).json(err.message);
//   }
// });
// app.get('/books', async (req, res) => {
//   try {
//     const body = await db.list({ include_docs: true });

//     const books = body.rows
//       .map(row => row.doc)
//       .filter(doc => doc && doc.data && doc.data.type === "book")
//       .map(doc => ({
//         id: doc._id,
//         title: doc.data.title,
//         author: doc.data.author,
//         isbn: doc.data.isbn,
//         copies: doc.data.copies
//       }));

//     res.json(books);

//   } catch (err) {
//     console.error("GET BOOKS ERROR:", err);
//     res.status(500).json(err.message);
//   }
// });
// app.put('/books/:id', async (req, res) => {
//   try {
//     const bookId = req.params.id;
//     const { title, author, isbn, copies } = req.body;

//     // Validation
//     if (!title || !author || !isbn || copies === undefined) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields are required"
//       });
//     }

//     // 1️⃣ Get existing document (to get _rev)
//     const existingBook = await db.get(bookId);

//     // 2️⃣ Update document
//     const updatedBook = {
//       _id: existingBook._id,
//       _rev: existingBook._rev,   // REQUIRED by CouchDB
//       data: {
//         title,
//         author,
//         isbn,
//         copies: Number(copies),
//         type: "book"
//       }
//     };

//     // 3️⃣ Save updated document
//     const response = await db.insert(updatedBook);

//     res.json({
//       success: true,
//       message: "Book updated successfully",
//       id: response.id
//     });

//   } catch (err) {
//     console.error("UPDATE BOOK ERROR:", err);

//     if (err.statusCode === 404) {
//       return res.status(404).json({
//         success: false,
//         message: "Book not found"
//       });
//     }

//     res.status(500).json({
//       success: false,
//       message: err.reason || err.message
//     });
//   }
// });


// app.delete('/books/:id', async (req, res) => {
//   try {
//     const bookId = req.params.id;

//     // 1️⃣ Get the document (needed to get _rev)
//     const book = await db.get(bookId);

//     // 2️⃣ Delete using _id and _rev
//     await db.destroy(book._id, book._rev);

//     // 3️⃣ Send success response
//     res.json({
//       success: true,
//       message: "Book deleted successfully",
//       id: bookId
//     });

//   } catch (err) {
//     console.error("DELETE BOOK ERROR:", err);

//     // Book not found
//     if (err.statusCode === 404) {
//       return res.status(404).json({
//         success: false,
//         message: "Book not found"
//       });
//     }

//     res.status(500).json({
//       success: false,
//       message: err.reason || err.message
//     });
//   }
// });

// // app.get('/', (req, res) => {
// //   res.send('📚 Library Management System API is running');
// // });

// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const express = require('express');
const cors = require('cors');
const nano = require('nano');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
const couchDBUrl = "https://ruler:ruler@192.168.57.254:5984";
const nanoInstance = nano(couchDBUrl);
const db = nanoInstance.db.use("library_db");


app.post('/books', async (req, res) => {
  try {
    const { title, author, isbn, copies } = req.body;

    if (!title || !author || !isbn || copies === undefined) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }
    const docId = `lms_2_${title.replace(/\s+/g, "_")}`;

    const bookDoc = {
      _id: docId,
      data: {
        title,
        author,
        isbn,
        copies: Number(copies),
        type: "book"
      }
    };

    const response = await db.insert(bookDoc);

    res.json({
      success: true,
      id: response.id
    });

  } catch (err) {
    console.error("ADD BOOK ERROR:", err);   
    if (err.statusCode === 409) {
      return res.status(409).json({
        success: false,
        message: "Book with same title already exists"
      });
    }

    res.status(500).json(err.message);
  }
});
app.get('/books', async (req, res) => {
  try {
    const body = await db.list({ include_docs: true });

    const books = body.rows
      .map(row => row.doc)
      .filter(doc => doc && doc.data && doc.data.type === "book")
      .map(doc => ({
        id: doc._id,
        title: doc.data.title,
        author: doc.data.author,
        isbn: doc.data.isbn,
        copies: doc.data.copies
      }));

    res.json(books);

  } catch (err) {
    console.error("GET BOOKS ERROR:", err);
    res.status(500).json(err.message);
  }
});
app.put('/books/:id', async (req, res) => {
  try {
    const bookId = req.params.id;
    const { title, author, isbn, copies } = req.body;

    // Validation
    if (!title || !author || !isbn || copies === undefined) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // 1️⃣ Get existing document (to get _rev)
    const existingBook = await db.get(bookId);

    // 2️⃣ Update document
    const updatedBook = {
      _id: existingBook._id,
      _rev: existingBook._rev,   // REQUIRED by CouchDB
      data: {
        title,
        author,
        isbn,
        copies: Number(copies),
        type: "book"
      }
    };

    // 3️⃣ Save updated document
    const response = await db.insert(updatedBook);

    res.json({
      success: true,
      message: "Book updated successfully",
      id: response.id
    });

  } catch (err) {
    console.error("UPDATE BOOK ERROR:", err);

    if (err.statusCode === 404) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(500).json({
      success: false,
      message: err.reason || err.message
    });
  }
});


app.delete('/books/:id', async (req, res) => {
  try {
    const bookId = req.params.id;

    // 1️⃣ Get the document (needed to get _rev)
    const book = await db.get(bookId);

    // 2️⃣ Delete using _id and _rev
    await db.destroy(book._id, book._rev);

    // 3️⃣ Send success response
    res.json({
      success: true,
      message: "Book deleted successfully",
      id: bookId
    });

  } catch (err) {
    console.error("DELETE BOOK ERROR:", err);

    // Book not found
    if (err.statusCode === 404) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    res.status(500).json({
      success: false,
      message: err.reason || err.message
    });
  }
});

// app.get('/', (req, res) => {
//   res.send('📚 Library Management System API is running');
// });

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
