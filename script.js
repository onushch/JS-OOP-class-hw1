class Book {
      constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
        this.isAvailable = true;
      }
      toggleAvailability() {
        this.isAvailable = !this.isAvailable;
      }
    }

    class Library {
      constructor() {
        this.books = [];
      }
      addBook(book) { this.books.push(book); renderBooks(); }
      findBookByTitle(title) {
        return this.books.find(b => b.title.toLowerCase() === title.toLowerCase());
      }
      listAvailableBooks() {
        return this.books.filter(b => b.isAvailable);
      }
      removeBook(title) {
        this.books = this.books.filter(b => b.title.toLowerCase() !== title.toLowerCase());
        renderBooks();
      }
    }

    const library = new Library();

    function addBook() {
      const title = document.getElementById("title").value;
      const author = document.getElementById("author").value;
      const year = document.getElementById("year").value;
      if (title && author && year) {
        library.addBook(new Book(title, author, year));
        document.getElementById("title").value = "";
        document.getElementById("author").value = "";
        document.getElementById("year").value = "";
      }
    }

    function renderBooks() {
      const list = document.getElementById("book-list");
      list.innerHTML = "";
      library.listAvailableBooks().forEach(book => {
        const div = document.createElement("div");
        div.className = "book";
        div.innerHTML = `${book.title} — ${book.author} (${book.year})
          <button onclick="borrowBook('${book.title}')">Взяти</button>
          <button onclick="library.removeBook('${book.title}')">❌ Видалити</button>`;
        list.appendChild(div);
      });
    }

    function borrowBook(title) {
      const book = library.findBookByTitle(title);
      if (book && book.isAvailable) {
        book.toggleAvailability();
        alert(`Ти взяв книгу: ${book.title}`);
        renderBooks();
      }
    }