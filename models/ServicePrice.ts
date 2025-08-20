import mongoose, { Schema, Document } from 'mongoose';


export interface IPriceOption extends Document {
    serviceId : mongoose.Schema.Types.ObjectId;
    price: number;
    duration: number;
    type: string;
}

const priceOptionSchema: Schema = new Schema({
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    duration: { type: Number, required: true },
    price: { type: Number, required: true },
    type: { type: String, enum: ['Hourly', 'Weekly', 'Monthly'], required: true }
});

export default mongoose.model<IPriceOption>('PriceOption', priceOptionSchema);