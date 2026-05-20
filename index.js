use Bookstore
db.createCollection("books")
db.createCollection("authors")
db.createCollection("members")
db.createCollection("orders")

db.authors.insertMany([
  {
    name: "J.K. Rowling",
    country: "United Kingdom"
  },
  {
    name: "George Orwell",
    country: "India"
  }
])

db.books.insertMany([
  {
    title: "Harry Potter and the Philosopher's Stone",
    genre: "Fantasy",
    price: 25,
    author: "J.K. Rowling"
  },
  {
    title: "1984",
    genre: "Dystopian",
    price: 18,
    author: "George Orwell"
  }
])
db.members.insertMany([
  {
    fullName: "Azizbek Karimov",
    email: "azizbek@gmail.com",
    phone: "+998901112233"
  },
  {
    fullName: "Ali Valiyev",
    email: "ali@gmail.com",
    phone: "+998909998877"
  }
])
