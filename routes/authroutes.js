import { Router } from "express";
import { Login } from "../controller/auth.js";
const router = Router();
router.post("/login", Login);
export default router;
//# sourceMappingURL=authroutes.js.map