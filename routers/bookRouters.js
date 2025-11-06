import * as BookController from '../controllers/Bookcontroller.js';
import express from "express";

const bookRouter = express.Router();

bookRouter.get('/all', BookController.fetchBooks);
bookRouter.post('/new', BookController.createbook);
bookRouter.put('/edit/:bookId', BookController.editBook);
bookRouter.delete('/delete/:bookId', BookController.deleteBook);

export default bookRouter;
