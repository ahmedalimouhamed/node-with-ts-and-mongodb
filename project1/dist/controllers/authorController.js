import { Author } from '../models/Author.js';
export const authorController = {
    async createAuthor(req, res) {
        try {
            const { name, bio } = req.body;
            const author = new Author({ name, bio });
            await author.save();
            res.status(201).json({ message: 'Author created successfully', author });
        }
        catch (error) {
            console.error('Error creating author:', error);
            res.status(500).json({ message: 'Failed to create author', error });
        }
    },
    async getAuthors(req, res) {
        try {
            const authors = await Author.find().populate('books', 'title isbn');
            res.status(200).json(authors);
        }
        catch (error) {
            console.error('Error getting authors:', error);
            res.status(500).json({ message: 'Failed to get authors', error });
        }
    },
    async getAuthorById(req, res) {
        try {
            const author = await Author.findById(req.params.id).populate('books');
            if (!author()) {
                res.status(404).json({ message: 'Auteur non trouvé' });
                return;
            }
        }
        catch (error) {
            console.error('Error getting author by id:', error);
            res.status(500).json({ message: 'Failed to get author by id', error });
        }
    }
};
//# sourceMappingURL=authorController.js.map