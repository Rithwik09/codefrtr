import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cateryRoutes from './routes/categoryroutes.js';
dotenv.config();
const app = express();
app.use(express.json());
mongoose.connect(process.env.mongodburl)
    .then(() => { console.log('Database connected successfully'); })
    .catch((err) => {
    console.error('Database connection error:', err);
});
app.use(cateryRoutes);
export default app;
//# sourceMappingURL=app.js.map