
import { Router } from "express";

import {
  obtenerPesajesCombass,
  obtenerPesajesCombassPorRango,
} from "../../controllers/COCLI_COMBAS/pesajesCombass.controller.js";

import { requireAuth } from "../../middlewares/auth.middleware.js";

const router = Router();

router.get("/", requireAuth, obtenerPesajesCombass);
router.get("/rango", requireAuth, obtenerPesajesCombassPorRango);

export default router;
