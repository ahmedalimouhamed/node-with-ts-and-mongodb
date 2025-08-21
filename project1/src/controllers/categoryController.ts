import {Request, Response} from 'express';
import {Category} from '../models/Category.js';

export const categoryController = {
    async createCategory(req: Request, res: Response) : Promise<void>{
        try{
            const {name, description} = req.body;

            const category = new Category({name, description});
            await category.save();

            res.status(201).json({message: 'Category created successfully', category});
        } catch (error) {
            console.error('Error creating category:', error);
            res.status(500).json({message: 'Failed to create category', error});
        }
    },

    async getCategories(req: Request, res: Response) : Promise<void>{
        try{
            const categories = await Category.find().populate('books', 'title isbn');
            res.status(200).json(categories);
        }catch(error){
            console.error('Error getting categories:', error);
            res.status(500).json({message: 'Failed to get categories', error});
        }
    },

    async getCategoryById(req: Request, res: Response): Promise<void>{
        try{
            const category = await Category.findById(req.params.id).populate('books');

            if(!category){
                res.status(404).json({message: 'Category non trouvée'});
                return
            }

            res.status(200).json(category);
        }catch(error){
            console.error('Error getting category by id:', error);
            res.status(500).json({message: 'Failed to get category by id', error});
        }
    },

    async updateCategory(req: Request, res: Response): Promise<void>{
        try{
            const {name, bio} = req.body;

            const category = await Category.findByIdAndUpdate(
                req.params.id,
                {name, bio},
                {new: true, runValidators: true}
            );

            if(!category){
                res.status(404).json({message: "Category non trouvée"});
                return;
            }

            res.status(200).json({message: 'Category mis à jour avec succès', category});

        }catch(error){
            console.error('Error updating author:', error);
            res.status(500).json({message: 'Failed to update author', error});
        }
    },

    async deleteCategory(req: Request, res: Response): Promise<void>{
        try{
            const category = await Category.findByIdAndDelete(req.params.id);

            if(!category){
                res.status(404).json({message: 'Category non trouvée'});
                return;
            }

            res.status(204).json({message: 'Category supprimée avec succès'});
        }catch(error){
            console.error('Error deleting category:', error);
            res.status(500).json({message: 'Failed to delete category', error});
        }
    }
}
