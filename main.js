function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
}

class Book {
  constructor(title, author, pages, read) {
    this.uuid = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  }

  toggleRead() {
    this.read = !this.read;
  }
}

class Library {
  constructor() {
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
    renderBook(book, this);
  }

  getBook(uuid) {
    return this.books.find((book) => book.uuid === uuid);
  }

  removeBook(uuid) {
    this.books = this.books.filter((book) => book.uuid !== uuid);
  }

  render() {
    const grid = document.querySelector(".book__grid");
    grid.innerHTML = "";

    this.books.forEach((book) => renderBook(book, this));
  }
}

function renderBook(book, library) {
  const grid = document.querySelector(".book__grid");

  const card = createElement("div", "book__card");
  card.dataset.id = book.uuid;

  const toggleButton = createElement(
    "button",
    book.read ? "btn book__card-toggle" : "btn book__card-toggle-not",
    book.read ? "Read" : "Not Read",
  );
  toggleButton.addEventListener("click", () => {
    const currentBook = library.getBook(book.uuid);

    currentBook.toggleRead();
    toggleButton.textContent = currentBook.read ? "Read" : "Not Read";
    toggleButton.className = currentBook.read
      ? "btn book__card-toggle"
      : "btn book__card-toggle-not";
  });

  const removeButton = createElement(
    "button",
    "btn book__card-remove",
    "Remove",
  );
  removeButton.addEventListener("click", () => {
    library.removeBook(book.uuid);
    library.render();
  });

  card.append(
    createElement("h2", "book__card-title", book.title),
    createElement("p", "book__card-author", book.author),
    createElement("p", "book__card-pages", `${book.pages} pages`),
    toggleButton,
    removeButton,
  );

  grid.appendChild(card);
}

function createBook(title, author, pages, read) {
  if (!title || !author || !pages) {
    throw new Error("Empty fields");
  }

  return new Book(title, author, pages, read);
}

const library = new Library();

const formCreate = document.getElementById("createBook");

formCreate.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = document.getElementById("bookTitle").value;
  const author = document.getElementById("bookAuthor").value;
  const pages = document.getElementById("bookPages").value;
  const read = document.getElementById("bookRead").checked;

  const newBook = createBook(title, author, pages, read);

  library.addBook(newBook);

  formCreate.reset();
});
