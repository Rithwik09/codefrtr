import type { Request, Response } from 'express';
import Category from '../models/Category.js';
import Service from '../models/Service.js';


export const createCategory = async (req: Request, res: Response) => {
    try {
        const { name } = req.body;
        const newCategory = new Category({ name });
        await newCategory.save();
        return res.status(201).json({ message: 'Category created successfully', category: newCategory });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
}

export const getCategories = async (req: Request, res: Response) => {
    try {
        const categories = await Category.find();
        {
            return res.status(200).json(categories);
        }
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
}

export const updateCategories = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        const updatedCategory = await Category.findByIdAndUpdate(id, name, { new: true });
        if (!updatedCategory) {
            return res.status(404).json({ message: 'Category not found' });
        }   
        return res.status(200).json({ message: 'Category updated successfully', category: updatedCategory });
    }
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
}   

export const deleteCategory = async (req: Request, res: Response) => {
    try {
        const { categoryId } = req.params;
        const services = await Service.find({ categoryId }); 
        if (services.length > 0) {
            return res.status(400).json({ message: 'Cannot delete category with associated services' });
        }

        const result = await Category.findByIdAndDelete(categoryId);
        if (!result) {
            return res.status(404).json({ message: 'Category not found' });
        }

        return res.status(200).json({ message: 'Category deleted successfully' });
    } 
    catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};