import BookCard from "./BookCard";

function BookList({
 books,
 deleteBook,
 editBook
}){

return (

<div className="books">

{
books.length===0 ?

<h3>No books added yet</h3>

:

books.map(book=>(

<BookCard
 key={book.id}
 book={book}
 deleteBook={deleteBook}
 editBook={editBook}
/>

))

}

</div>

)
}

export default BookList;