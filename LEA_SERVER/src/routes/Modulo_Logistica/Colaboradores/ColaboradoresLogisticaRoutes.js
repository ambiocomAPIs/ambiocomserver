import { Router } from "express";
import {
  getPersonal,
  createPersonal,
  updatePersonal,
  deletePersonal,
} from "../../../controllers/Modulo_Logistica/Colaboradores/ColaboradoresLogisticaController.js";
import { requireAuth } from "../../../middlewares/auth.middleware.js";

const router = Router();
router.get("/", requireAuth, getPersonal);
router.post("/", requireAuth, createPersonal);
router.put("/:id", requireAuth, updatePersonal);  
router.delete("/:id", requireAuth, deletePersonal);

export default router;