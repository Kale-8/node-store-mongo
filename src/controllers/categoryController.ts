import {Request, Response, NextFunction} from "express";
import * as categoryService from "../services/categoryService";

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const cat = await categoryService.createCategory(req.body);
        res.status(201).json(cat);
    } catch (err) {
        next(err);
    }
};

export const getCategories = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const cats = await categoryService.getAllCategories();
        res.json(cats);
    } catch (err) {
        next(err);
    }
};

export const getCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const cat = await categoryService.getCategoryById(req.params.id);
        if (!cat) return res.status(404).json({message: "Categoría no encontrada"});
        res.json(cat);
    } catch (err) {
        next(err);
    }
};

export const updateCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const updated = await categoryService.updateCategory(req.params.id, req.body);
        if (!updated) return res.status(404).json({message: "Categoría no encontrada"});
        res.json(updated);
    } catch (err) {
        next(err);
    }
};

export const deleteCategory = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const deleted = await categoryService.deleteCategory(req.params.id);
        if (!deleted) return res.status(404).json({message: "Categoría no encontrada"});
        res.json({message: "Categoría eliminada"});
    } catch (err) {
        next(err);
    }
};