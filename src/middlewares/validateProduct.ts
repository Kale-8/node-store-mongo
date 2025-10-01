import {Request, Response, NextFunction} from "express";
import {Category} from "../models/Category";
import {Types} from "mongoose";

export const validateProductMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {name, price, category} = req.body;

        if (!name || typeof name !== "string") {
            return res.status(400).json({message: "El nombre es requerido y debe ser una cadena"});
        }

        if (price === undefined || typeof price !== "number" || price < 0) {
            return res.status(400).json({message: "El precio es requerido y debe ser un número positivo"});
        }

        if (!category || !Types.ObjectId.isValid(category)) {
            return res.status(400).json({message: "La categoría es requerida y debe ser un ObjectId válido"});
        }

        const catExists = await Category.findById(category);
        if (!catExists) {
            return res.status(400).json({message: "La categoría indicada no existe"});
        }

        next();
    } catch (err) {
        next(err);
    }
};