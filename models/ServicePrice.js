import mongoose, { Schema, Document } from 'mongoose';
const priceOptionSchema = new Schema({
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true
    },
    duration: { type: Number, required: true },
    price: { type: Number, required: true },
    type: { type: String, enum: ['Hourly', 'Weekly', 'Monthly'], required: true }
});
export default mongoose.model('PriceOption', priceOptionSchema);
//# sourceMappingURL=ServicePrice.js.map