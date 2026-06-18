
function BookCard({
 book,
 deleteBook,
 editBook
}){

return (

<div className="card">

<h2>{book.title}</h2>

<p>
Author: {book.author}
</p>

<p>
Category: {book.category}
</p>

<p>
Price: ₹{book.price}
</p>

<div>

<button
className="edit"
onClick={()=>editBook(book)}
>
Edit
</button>

<button
className="delete"
onClick={()=>deleteBook(book.id)}
>
Delete
</button>


</div>


</div>

)

}

export default BookCard;