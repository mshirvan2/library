const myLibrary = []; 
let libArray = document.getElementById("library");
let newBook = document.getElementById("new-book-button")
let dialog = document.getElementById("book-dialog")
let bookForm = document.getElementById("book-form")

function Book(name, author, pages, read){
    this.id = crypto.randomUUID()
    this.author = author;
    this.name = name;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(name, author, pages, read){

    let book = new Book(name, author, pages, read)
    myLibrary.push(book);

}



function removeBook(id) {
    const index = myLibrary.findIndex((b) => b.id === id);
    myLibrary.splice(index, 1);
}

function createBookCard(book) {
    const card = document.createElement("div");
    card.textContent = `${book.name} ${book.author}`;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.dataset.id = book.id;
    removeBtn.addEventListener("click", () => {
        removeBook(removeBtn.dataset.id);
        displayBooks();
    });

    card.appendChild(removeBtn);
    return card;
}

function displayBooks() {
    libArray.innerHTML = "";
    myLibrary.forEach((book) => {
        libArray.appendChild(createBookCard(book));
    });
}


newBook.addEventListener("click",  () => {
    dialog.showModal()
})


bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const read = document.getElementById("read").checked;

    addBookToLibrary(title, author, pages, read);
    displayBooks();
    dialog.close(); 
    bookForm.reset();

})