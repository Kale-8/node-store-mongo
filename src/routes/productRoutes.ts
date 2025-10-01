import {Router} from "express";
import * as ctrl from "../controllers/productController";
import {validateProductMiddleware} from "../middlewares/validateProduct";

const router = Router();

router.post("/", validateProductMiddleware, ctrl.createProduct);
router.get("/", ctrl.getProducts);
router.get("/:id", ctrl.getProduct);
router.put("/:id", validateProductMiddleware, ctrl.updateProduct);
router.delete("/:id", ctrl.deleteProduct);

export default router;