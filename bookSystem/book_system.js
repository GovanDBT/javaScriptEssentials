// array object
let books = [];

// adds book to array
function addBook() {
    // retrieve data from form
    const bookName = document.getElementById("bookName").value;
    const authorName = document.getElementById("authorName").value;
    const bookDescription = document.getElementById("bookDescription").value;
    const pageNumber = parseInt(document.getElementById("pagesNumber").value);

    if (bookName && authorName && bookDescription && !isNaN(pageNumber)) {
        // create a book object
        const book = {
            name: bookName,
            author: authorName,
            description: bookDescription,
            pages: pageNumber
        }

        // add new books to array
        books.push(book);
        showBooks();
        clearInputs();
    } else {
        alert('Please fill in a fields correctly')
    }
}

// function to show newly added books
function showBooks() {
    const booksDiv = books.map((book, index) => `<h1>book Number: ${index + 1}</h1>
        <p><strong>Book Name: </strong>${book.name}</p>
        <p><strong>Author Name:</strong> ${book.author}</p>
        <p><strong>Book Description:</strong> ${book.description}</p>
        <p><strong>No. of Pages:</strong> ${book.pages} page(s)</p>
        <button onclick="editBook(${index})">Edit</button>
        <button onclick="deleteBook(${index})">Delete</button>`
    );
    document.getElementById('books').innerHTML = booksDiv.join('');
}

// function to edit books
function editBook(index) {
    const book = books[index];
    document.getElementById("bookName").value = book.name;
    document.getElementById("authorName").value = book.author;
    document.getElementById("bookDescription").value = book.description;
    document.getElementById("pagesNumber").value = book.pageNumber;
    books.splice(index, 1); // removed old entry
    showBooks(); // refresh list
}

// clears the input field
function clearInputs() {
    document.getElementById('bookName').value = '';
    document.getElementById('authorName').value = '';
    document.getElementById('bookDescription').value = '';
    document.getElementById('pagesNumber').value = '';
 }

 // deletes a book
function deleteBook(index) {
    if (confirm(`Are you sure your want to delete book number ${index + 1}`) == true) {
        books.splice(index, 1); // removed the book from the array
        showBooks(); // refresh the display
    }
}