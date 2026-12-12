const express = require('express')
const morgan = require('morgan')
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')
const Book = require('./models/book.js')
const app = express()
const methodOverride = require('method-override')


mongoose.connect(process.env.MONGODB_URI).catch((error) => {
  console.log('MongoDB connection error:', error.message)
})
mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})


app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))
app.use(express.static('public'))
app.use(methodOverride('_method'))


const books = []


app.get('/', (req, res) => {
  res.render('home.ejs')
})

app.get('/books/new', (req, res) => {
  res.render('books/new.ejs')
})

app.post('/books', async (req, res) => {
  const createdBook = await Book.create(req.body)
  console.log(books)
  res.redirect('/books')
})

app.get('/books', async (req, res) => {
  const allBooks = await Book.find({})
  res.render('books/index.ejs', { books: allBooks })
})

app.get('/books/:bookId', async (req, res) => {
  const foundBook = await Book.findById(req.params.bookId)
  res.render('books/show.ejs', {book: foundBook})
})

app.delete('/books/:bookId', async (req, res) => {
  const deleteBook = req.params.bookId
  await Book.findByIdAndDelete(deleteBook)
  res.redirect('/books')

})

app.get('/books/:bookId/edit', async (req, res) => {
  const foundBook = await Book.findById(req.params.bookId)
  res.render('books/edit.ejs', { book: foundBook })
})

app.put('/books/:bookId', async (req, res) => {
  await Book.findByIdAndUpdate(req.params.bookId, req.body)
  res.redirect(`/books/${req.params.bookId}`)
})

app.listen(3000, () => {
  console.log('Listening on port 3000')
})
