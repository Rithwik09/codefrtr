import { Router } from 'express';
import { authenticateJWT } from '../controller/middleware/auth.middleware.js';
import { createCategory, getCategories, updateCategories, deleteCategory } from '../controller/category.js';
const router = Router();
router.post('/category', authenticateJWT, createCategory);
router.get('/categories', authenticateJWT, getCategories);
router.put('/category/:id', authenticateJWT, updateCategories);
router.delete('/category/:categoryId', authenticateJWT, deleteCategory);
export default router;
//# sourceMappingURL=categoryroutes.js.map