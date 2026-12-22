import express from "express";

import {
  obtenerProveedoresLogistica,
  crearProveedorLogistica,
  actualizarProveedorLogistica,
  eliminarProveedorLogistica,
} from "../../../controllers/Modulo_Logistica/Proveedores/proveedoresLogisticaController.js";

import { requireAuth } from "../../../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", requireAuth, obtenerProveedoresLogistica);
router.post("/", requireAuth, crearProveedorLogistica);
router.put("/:id", requireAuth, actualizarProveedorLogistica);
router.delete("/:id", requireAuth, eliminarProveedorLogistica);

export default router;