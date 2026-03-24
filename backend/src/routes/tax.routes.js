import { Router } from "express";
import { calculateTaxController } from "../controllers/tax.controller.js";

const router = Router();

router.post("/calculate", calculateTaxController);

export default router;
