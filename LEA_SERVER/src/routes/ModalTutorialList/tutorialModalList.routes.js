import { Router } from "express";
import { requireAuth, requireRole } from "../../middlewares/auth.middleware.js";
import {
  crearTutorial,
  obtenerTutoriales,
  obtenerTutorialPorId,
  actualizarTutorial,
  eliminarTutorial,
} from "../../controllers/ModalTutorialList/tutorialModalList.controller.js";


const router = Router();

router.post("/", requireAuth, requireRole("developer"), crearTutorial);
router.get("/", obtenerTutoriales);
router.get("/:id", obtenerTutorialPorId);
router.put("/:id", requireAuth, requireRole("developer"), actualizarTutorial);
router.delete("/:id", requireAuth, requireRole("developer"), eliminarTutorial);

export default router;