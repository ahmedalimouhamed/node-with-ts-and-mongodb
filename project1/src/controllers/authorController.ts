import {Request, Response} from 'express';
import {Author} from '../models/Author.js';

export const authorController = {
    async createAuthor(req: Request, res: Response) : Promise<void>{
        try{
            const {name, bio} = req.body;

            const author = new Author({name, bio});
            await author.save();

            res.status(201).json({message: 'Author created successfully', author});
        } catch (error) {
            console.error('Error creating author:', error);
            res.status(500).json({message: 'Failed to create author', error});
        }
    },

    async getAuthors(req: Request, res: Response) : Promise<void>{
        try{
            const authors = await Author.find().populate('books', 'title isbn');
            res.status(200).json(authors);
        }catch(error){
            console.error('Error getting authors:', error);
            res.status(500).json({message: 'Failed to get authors', error});
        }
    },

    async getAuthorById(req: Request, res: Response): Promise<void>{
        try{
            const author = await Author.findById(req.params.id).populate('books');

            if(!author){
                res.status(404).json({message: 'Auteur non trouvé'});
                return
            }

            res.status(200).json(author);
        }catch(error){
            console.error('Error getting author by id:', error);
            res.status(500).json({message: 'Failed to get author by id', error});
        }
    },

    async updateAuthor(req: Request, res: Response): Promise<void>{
        try{
            const {name, bio} = req.body;

            const author = await Author.findByIdAndUpdate(
                req.params.id,
                {name, bio},
                {new: true, runValidators: true}
            );

            if(!author){
                res.status(404).json({message: "Auteur non trouvé"});
                return;
            }

            res.status(200).json({message: 'Auteur mis à jour avec succès', author});

        }catch(error){
            console.error('Error updating author:', error);
            res.status(500).json({message: 'Failed to update author', error});
        }
    },

    async deleteAuthor(req: Request, res: Response): Promise<void>{
        try{
            const author = await Author.findByIdAndDelete(req.params.id);

            if(!author){
                res.status(404).json({message: 'Auteur non trouvé'});
                return;
            }

            res.status(204).json({message: 'Auteur supprimé avec succès'});
        }catch(error){
            console.error('Error deleting author:', error);
            res.status(500).json({message: 'Failed to delete author', error});
        }
    }
}
