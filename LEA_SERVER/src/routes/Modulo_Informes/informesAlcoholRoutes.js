import { Router } from "express";
import {
  crearInforme,
  listarInformes,
  obtenerInformePorId,
  eliminarInforme,
} from "../../controllers/Modulo_Informes/InformeAlcohol.controller.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.post("/", requireAuth, crearInforme);
router.get("/", requireAuth, listarInformes);
router.get("/:id", requireAuth, obtenerInformePorId);
router.delete("/:id", requireAuth, eliminarInforme);

export default router;
