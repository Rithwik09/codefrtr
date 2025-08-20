import mongoose, { Schema, Document } from 'mongoose';
const serviceSchema = new Schema({
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    },
    name: { type: String, required: true },
    type: { type: String, enum: ['Normal', 'VIP'], required: true },
});
export default mongoose.model('Service', serviceSchema);
//# sourceMappingURL=Service.js.map