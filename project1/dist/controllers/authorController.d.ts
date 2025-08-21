import { Request, Response } from 'express';
export declare const authorController: {
    createAuthor(req: Request, res: Response): Promise<void>;
    getAuthors(req: Request, res: Response): Promise<void>;
    getAuthorById(req: Request, res: Response): Promise<void>;
};
