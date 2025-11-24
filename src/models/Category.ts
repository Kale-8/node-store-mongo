import {Schema, model, Document} from "mongoose";

export interface ICategory extends Document {
    name: string;
    description: string;
    createdAt: Date;
}

const CategorySchema = new Schema<ICategory>({
    name: {type: String, required: true, unique: true, trim: true},
    description: {type: String, required: true, trim: true},
    createdAt: {type: Date, default: Date.now},
});

export const Category = model<ICategory>("Category", CategorySchema);