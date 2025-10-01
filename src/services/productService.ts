import {Product, IProduct} from "../models/Product";

export const createProduct = async (data: Partial<IProduct>) => {
    const p = new Product(data);
    return await p.save();
};

export const getAllProducts = async () => {
    return Product.find().populate("category").sort({createdAt: -1});
};

export const getProductById = async (id: string) => {
    return Product.findById(id).populate("category");
};

export const updateProduct = async (id: string, data: Partial<IProduct>) => {
    return Product.findByIdAndUpdate(id, data, {new: true, runValidators: true}).populate("category");
};

export const deleteProduct = async (id: string) => {
    return Product.findByIdAndDelete(id);
};