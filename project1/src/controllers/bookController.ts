import {Request, Response} from 'express';
import {Book} from '../models/Book.js';
import {Author} from '../models/Author.js';
import {Category} from '../models/Category.js';

export const bookController = {
    async createBook(req: Request, res: Response): Promise<void>{
        try{
            const {title, description, publicationYear, isbn, price, authors, category} = req.body;
            const authorsExist = await Author.find({_id: {$in: authors}});
            if(authorsExist.length !== authors.length){
                res.status(400).json({message: 'Un ou plusieurs auteurs non trouvés'});
                return;
            }

            const categoryExists = await Category.findById(category);
            if(!categoryExists){
                res.status(400).json({message: 'Category non trouvée'});
                return;
            }

            const book = new Book({title, description, publicationYear, isbn, price, authors, category});
            await book.save();

            await Category.findByIdAndUpdate(
                category,
                {$addToSet: {books: book._id}}
            );

            res.status(201).json({message: 'Book created successfully', book});
        }catch(error){
            console.error('Error creating book:', error);
            res.status(500).json({message: 'Failed to create book', error});
        }
    },

    async getBooks(req: Request, res: Response):Promise<void>{
        try{
            const books = await Book.find()
                .populate('authors', 'name bio')
                .populate('category', 'name description');
            res.status(200).json(books);
        }catch(error){
            console.error('Error getting books:', error);
            res.status(500).json({message: 'Failed to get books', error});
        }
    },

    async getBookById(req: Request, res: Response): Promise<void>{
        try{
            const book = await Book.findById(req.params.id)
                .populate('authors')
                .populate('category');

            if(!book){
                res.status(404).json({message: 'Book not found'});
                return;
            }

            res.status(200).json(book);
        }catch(error){
            console.error('Error getting book by id:', error);
            res.status(500).json({message: 'Failed to get book by id', error});
        }
    }, 

    async updateBook(req: Request, res: Response) : Promise<void>{
        try{
            const {title, description, publicationYear, isbn, price, authors, category} = req.body;

            if (authors){
                const authorsExist = await Author.find({_id: {$in: authors}});
                if(authorsExist.length !== authors.length){
                    res.status(400).json({message: "Un ou plusieurs auteurs non trouvés"});
                    return;
                }
            }

            if (category){
                const categoryExists = await Category.findById(category);
                if(!categoryExists){
                    res.status(400).json({message: "Category non trouvée"});
                    return;
                }
            }

            const oldBook = await Book.findById(req.params.id);
            const book = await Book.findByIdAndUpdate(
                req.params.id,
                {title, description, publicationYear, isbn, price, authors, category, previousAuthors: oldBook?.authors},
                {new: true, runValidators: true}
            );

            if(!book){
                res.status(404).json({message: 'Book not found'});
                return;
            }

            res.status(200).json({message: 'Book updated successfully', book});
        }catch(error){
            console.error('Error updating book:', error);
            res.status(500).json({message: 'Failed to update book', error});
        }
    },

    async deleteBook(req: Request, res: Response): Promise<void>{
        try{
            const book = await Book.findByIdAndDelete(req.params.id);
            if(!book){
                res.status(404).json({message: 'Book not found'});
                return;
            }
            await Author.updateMany(
                {_id: {$in: book.authors}},
                {$pull: {books: book._id}}
            );

            await Category.findByIdAndUpdate(
                book.category,
                {$pull: {books: book._id}}
            );

            res.status(204).json({message: 'Book deleted successfully'});
        }catch(error){
            console.error('Error deleting book:', error);
            res.status(500).json({message: 'Failed to delete book', error});
        }
    }
}
