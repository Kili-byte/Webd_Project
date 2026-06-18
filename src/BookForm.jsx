import {useEffect,useState} from "react";

function BookForm({addBook,editingBook}){

const [book,setBook]=useState({
 title:"",
 author:"",
 price:"",
 category:""
});

useEffect(()=>{

 if(editingBook){
  setBook(editingBook);
 }

},[editingBook]);

function handleChange(e){

 setBook({
  ...book,
  [e.target.name]:e.target.value
 });

}

function submit(e){

 e.preventDefault();

 if(
  !book.title ||
  !book.author ||
  !book.price
 ){
  alert("Fill all details");
  return;
 }

 addBook(book);

 setBook({
  title:"",
  author:"",
  price:"",
  category:""
 });

}

return (

<form onSubmit={submit} className="form">

<input
 name="title"
 placeholder="Book Title"
 value={book.title}
 onChange={handleChange}
/>

<input
 name="author"
 placeholder="Author"
 value={book.author}
 onChange={handleChange}
/>

<input
 name="price"
 placeholder="Price"
 value={book.price}
 onChange={handleChange}
/>

<input
 name="category"
 placeholder="Category"
 value={book.category}
 onChange={handleChange}
/>

<button>

{editingBook ? "Update Book":"Add Book"}

</button>

</form>

)

}

export default BookForm;