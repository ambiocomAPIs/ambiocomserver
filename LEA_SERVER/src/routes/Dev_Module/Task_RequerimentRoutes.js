import { Router } from "express";
import {
  obtenerItems,
  obtenerItemsPorFecha,
  obtenerItemPorId,
  crearItem,
  actualizarItem,
  toggleCompletado,
  eliminarItem,
} from "../../controllers/Dev_Module/Task_RequerimentController.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.get("/", requireAuth, obtenerItems);
router.get("/por-fecha", requireAuth, obtenerItemsPorFecha);
router.get("/:id", requireAuth, obtenerItemPorId);
router.post("/", requireAuth, crearItem);
router.put("/:id", requireAuth, actualizarItem);
router.patch("/:id/toggle", requireAuth, toggleCompletado);
router.delete("/:id", requireAuth, eliminarItem);

export default router;