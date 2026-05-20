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

db.orders.insertMany([
  {
    member: "Azizbek Karimov",
    book: "1984",
    quantity: 1,
    orderDate: new Date("2026-05-20")
  },
  {
    member: "Ali Valiyev",
    book: "Harry Potter and the Philosopher's Stone",
    quantity: 2,
    orderDate: new Date("2026-05-21")
  }
])
db.authors.find()
db.books.find()
db.members.find()
db.orders.find()

db.books.find({
  author: "George Orwell"
})

db.books.find({
  genre: "Fantasy"
})

db.members.insertOne({
  name: "Sardor",
  age: 22,
  memberDate: "2026-05-23"
})

db.orders.insertOne({
  memberName: "Sardor",
  bookTitle: "1984",
  orderDate: "2026-05-23",
  quantity: 1
})

db.orders.aggregate([
  {
    $group: {
      _id: "$bookTitle",
      totalOrders: {
        $sum: "$quantity"
      }
    }
  }
])

db.members.aggregate([
  {
    $group: {
      _id: "$age",
      totalMembers: {
        $sum: 1
      }
    }
  }
])

db.books.aggregate([
  {
    $group: {
      _id: "$genre",
      totalBooks: {
        $sum: 1
      }
    }
  }
])

db.members.countDocuments()

db.orders.aggregate([
  {
    $group: {
      _id: "$memberName",
      totalOrders: {
        $sum: "$quantity"
      }
    }
  }])

