import mongoose, { Document } from 'mongoose';
export interface IPriceOption extends Document {
    serviceId: mongoose.Schema.Types.ObjectId;
    price: number;
    duration: number;
    type: string;
}
declare const _default: mongoose.Model<IPriceOption, {}, {}, {}, mongoose.Document<unknown, {}, IPriceOption, {}, {}> & IPriceOption & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=ServicePrice.d.ts.map