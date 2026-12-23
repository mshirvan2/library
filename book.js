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



function displayBooks(){
    libArray.innerHTML = "";
    myLibrary.forEach((book) => {
        let card = document.createElement("div")
        card.textContent =`${book.name} ${book.author}`
        libArray.appendChild(card)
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