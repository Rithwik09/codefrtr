import mongoose, { Document } from 'mongoose';
import type { IPriceOption } from './ServicePrice.js';
interface IService extends Document {
    categoryId: mongoose.Schema.Types.ObjectId;
    name: string;
    type: string;
    priceOptions: IPriceOption[];
}
declare const _default: mongoose.Model<IService, {}, {}, {}, mongoose.Document<unknown, {}, IService, {}, {}> & IService & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=Service.d.ts.map