const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
  name: String,
  image: String,
  category: String,
  description: String
})

const Book = mongoose.model('Book', bookSchema)

module.exports = Book
