import { useEffect, useState } from "react";
import BookForm from "./BookForm";
import BookList from "./BookList";

function App() {

  const [books,setBooks] = useState(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : [];
  });

  const [editingBook,setEditingBook] = useState(null);

  useEffect(()=>{
    localStorage.setItem(
      "books",
      JSON.stringify(books)
    );
  },[books]);

  function addBook(book){

    if(editingBook){

      setBooks(
        books.map(b =>
          b.id === editingBook.id
          ? {...book,id:b.id}
          : b
        )
      );

      setEditingBook(null);

    }else{

      setBooks([
        ...books,
        {
          ...book,
          id:Date.now()
        }
      ]);

    }

  }

  function deleteBook(id){

    setBooks(
      books.filter(
        book=>book.id!==id
      )
    );

  }

  function editBook(book){

    setEditingBook(book);

  }

  return (

    <div className="container">

      <h1>📚 BookVault</h1>

      <p className="subtitle">
        Manage your books easily
      </p>

      <BookForm
        addBook={addBook}
        editingBook={editingBook}
      />

      <BookList
        books={books}
        deleteBook={deleteBook}
        editBook={editBook}
      />

    </div>

  );
}

export default App;