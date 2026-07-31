const myLibrary  = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.info = function () {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${
        this.read ? "read" : "not read yet"
    }`;
};

function addBookToLibrary(title, author, pages, read) {
    const book = new book(title, author, pages, read);
    myLibrary.push(book);
    return book;
}

function displayBooks() {
    const container = document.querySelector('#book-container');
    container.innerHTML = '';

    myLibrary.forEach((book) => {
        const card = document.createElement('div');
        card.classList.add('book-card');
        card.dataset.id = book.id;

        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>by ${book.author}</p>
            <p>${book.pages} pages</p>
            <button class="toggle-read-btn">${book.read ? 'Read' : 'Not Read'}</button>
            <button class="remove-btn">Remove</button>
            `;

        container.appendChild(card);
    });
}

displayBooks();