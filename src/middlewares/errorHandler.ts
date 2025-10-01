import {Request, Response, NextFunction} from "express";

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err);

    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map((e: any) => e.message);
        return res.status(400).json({message: "Error de validación", errors: messages});
    }

    if (err.code === 11000) {
        const key = Object.keys(err.keyValue)[0];
        return res.status(400).json({message: `Valor duplicado para '${key}': ${err.keyValue[key]}`});
    }

    res.status(500).json({message: "Error interno del servidor"});
};