import mongoose, { Schema, Document } from 'mongoose';
import type { IPriceOption } from './ServicePrice.js';

interface IService extends Document {
    categoryId: mongoose.Schema.Types.ObjectId;
    name: string;
    type: string;
    priceOptions: IPriceOption[];
}

const serviceSchema: Schema = new Schema({
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'},
    name: {type: String, required: true},
    type: {type: String, enum:['Normal', 'VIP'], required: true},
})

export default mongoose.model<IService>('Service', serviceSchema);  