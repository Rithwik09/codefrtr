import type { Request, Response } from 'express';
import Category from '../models/Category.js';
import Service from '../models/Service.js';
import ServicePrice from '../models/ServicePrice.js';

export const createService = async (req: Request, res: Response) => {
    try {
        const { categoryId } = req.params;
        const { name, type, priceOptions } = req.body;
        const category = await Category.findById(categoryId);
        if (!category) {
            return res.status(404).json({ message: 'Category not found' });
        }
        const newService = new Service({ name, type, categoryId });
        await newService.save();

        const priceOptionsWithServiceId = priceOptions.map((Option:any) => ({
            ...Option,
            serviceId: newService._id
        }));

        const newPriceOptions = await ServicePrice.insertMany(priceOptionsWithServiceId);
        newService.priceOptions = newPriceOptions.map(option => option._id);

        await newService.save();

        return res.status(201).json({ message: 'Service created successfully', service: newService });
      
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};


export const getServices = async (req: Request, res: Response) => {
    try {
        const { categoryId } = req.params;
        const services = await Service.find({ categoryId }).populate('priceOptions');
        if(!services) {
            return res.status(404).json({ message: 'No services found for this category' });
        }
        return res.status(200).json(services);

    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};

export const updateService = async (req: Request, res: Response) => {
    try{
         const { categoryId, serviceId } = req.params;
         const { name, type, priceOptions } = req.body;
            const service = await Service.findById(serviceId);
         if (!service) {
             return res.status(404).json({ message: 'Service not found' });
         }
            const updatedService = await Service.findByIdAndUpdate(serviceId, { name, type }, { new: true });   

            if (!updatedService) {  
                return res.status(404).json({ message: 'Service not found' });
            }   
            return res.status(200).json({ message: 'Service updated successfully', service: updatedService });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};

export const deleteService = async (req: Request, res: Response) => {
    try {
        const { serviceId } = req.params;
        const service = await Service.findById(serviceId);
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }   
        await ServicePrice.deleteMany({ serviceId });
        return res.status(200).json({ message: 'Service deleted successfully' });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }   
};