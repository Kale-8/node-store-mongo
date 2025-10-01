import {Router} from "express";
import * as ctrl from "../controllers/categoryController";

const router = Router();

router.post("/", ctrl.createCategory);
router.get("/", ctrl.getCategories);
router.get("/:id", ctrl.getCategory);
router.put("/:id", ctrl.updateCategory);
router.delete("/:id", ctrl.deleteCategory);

export default router;