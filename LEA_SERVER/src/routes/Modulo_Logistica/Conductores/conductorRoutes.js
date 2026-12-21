import express from "express";
import {
  crearConductor,
  obtenerConductores,
  obtenerConductor,
  actualizarConductor,
  eliminarConductor,
} from "../../../controllers/Modulo_Logistica/Conductores/conductorController.js";
import { requireAuth } from "../../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", requireAuth, crearConductor);
router.get("/", requireAuth, obtenerConductores);
router.get("/:id", requireAuth, obtenerConductor);
router.put("/:id", requireAuth, actualizarConductor);
router.delete("/:id", requireAuth, eliminarConductor);

export default router;
