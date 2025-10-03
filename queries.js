// 🗂️ Task 2: Basic CRUD Operations

// Find all books in the "Fiction" genre
db.books.find({ genre: "Fiction" })

// Find books published after the year 2010
db.books.find({ published_year: { $gt: 2010 } })

// Find books by the author "George Orwell"
db.books.find({ author: "George Orwell" })

// Update the price of "The Alchemist" to 15.99
db.books.updateOne({ title: "The Alchemist" }, { $set: { price: 15.99 } })

// Delete the book titled "Moby Dick"
db.books.deleteOne({ title: "Moby Dick" })



// 🧠 Task 3: Advanced Queries

// Find books that are in stock and published after 2010
db.books.find({ in_stock: true, published_year: { $gt: 2010 } })

// Return only title, author, and price fields (projection)
db.books.find({}, { title: 1, author: 1, price: 1, _id: 0 })

// Sort books by price in ascending order
db.books.find().sort({ price: 1 })

// Sort books by price in descending order
db.books.find().sort({ price: -1 })

// Pagination: Page 1 (first 5 books)
db.books.find().limit(5)

// Pagination: Page 2 (skip first 5, show next 5)
db.books.find().skip(5).limit(5)



// 🔄 Task 4: Aggregation Pipeline

// Calculate average price of books by genre
db.books.aggregate([
  { $group: { _id: "$genre", avgPrice: { $avg: "$price" } } }
])

// Find the author with the most books
db.books.aggregate([
  { $group: { _id: "$author", count: { $sum: 1 } } },
  { $sort: { count: -1 } },
  { $limit: 1 }
])

// Group books by publication decade and count them
db.books.aggregate([
  {
    $group: {
      _id: { $floor: { $divide: ["$published_year", 10] } },
      count: { $sum: 1 }
    }
  },
  {
    $project: {
      decade: { $concat: [{ $toString: { $multiply: ["$_id", 10] } }, "s"] },
      count: 1,
      _id: 0
    }
  }
])



// ⚡ Task 5: Indexing

// Create an index on the title field
db.books.createIndex({ title: 1 })

// Create a compound index on author and published_year
db.books.createIndex({ author: 1, published_year: 1 })

// Use explain() to analyze performance of a query using the index
db.books.find({ title: "The Hobbit" }).explain("executionStats")
