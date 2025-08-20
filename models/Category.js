import mongoose, { Schema, Document } from 'mongoose';
const categorySchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
});
export default mongoose.model('Category', categorySchema);
//# sourceMappingURL=Category.js.map