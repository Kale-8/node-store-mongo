import {Category, ICategory} from "../models/Category";

export const createCategory = async (data: Partial<ICategory>) => {
    const cat = new Category(data);
    return await cat.save();
};

export const getAllCategories = async () => {
    return Category.find().sort({name: 1});
};

export const getCategoryById = async (id: string) => {
    return Category.findById(id);
};

export const updateCategory = async (id: string, data: Partial<ICategory>) => {
    return Category.findByIdAndUpdate(id, data, {new: true, runValidators: true});
};

export const deleteCategory = async (id: string) => {
    return Category.findByIdAndDelete(id);
};