import { Router } from 'express';
import { authenticateJWT } from '../controller/middleware/auth.middleware.js';
import { createService, getServices, updateService, deleteService } from '../controller/service.controller.js';
const router = Router();
router.post('/service', authenticateJWT, createService);
router.get('/services', authenticateJWT, getServices);
router.put('/service/:id', authenticateJWT, updateService);
router.delete('/service/:serviceId', authenticateJWT, deleteService);
//# sourceMappingURL=service.routes.js.map