import {Schema, model, Document, Types} from "mongoose";

export interface IProduct extends Document {
    name: string;
    price: number;
    category: Types.ObjectId;
    description?: string;
    inStock: boolean;
    createdAt: Date;
}

const ProductSchema = new Schema<IProduct>({
    name: {type: String, required: true, unique: true, trim: true},
    price: {type: Number, required: true, min: 0},
    category: {type: Schema.Types.ObjectId, ref: "Category", required: true},
    description: {type: String},
    inStock: {type: Boolean, default: true},
    createdAt: {type: Date, default: Date.now},
});

export const Product = model<IProduct>("Product", ProductSchema);