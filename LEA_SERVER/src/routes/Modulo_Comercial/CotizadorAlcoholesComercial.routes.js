import express from "express";
import { requireAuth } from "../../middlewares/auth.middleware.js";

import {
  crearCotizacionAlcohol,
  listarCotizacionesAlcohol,
  obtenerCotizacionAlcoholPorId,
  actualizarCotizacionAlcohol,
  cambiarEstadoCotizacionAlcohol,
  eliminarCotizacionAlcohol,
  resumenCotizacionesAlcohol,
} from "../../controllers/Modulo_Comercial/CotizadorAlcoholesComercial.Controller.js";

const router = express.Router();

router.get("/", requireAuth, listarCotizacionesAlcohol);
router.get("/resumen", requireAuth, resumenCotizacionesAlcohol);
router.get("/:id", requireAuth, obtenerCotizacionAlcoholPorId);

router.post("/", requireAuth, crearCotizacionAlcohol);

router.put("/:id", requireAuth, actualizarCotizacionAlcohol);
router.patch("/:id/estado", requireAuth, cambiarEstadoCotizacionAlcohol);

router.delete("/:id", requireAuth, eliminarCotizacionAlcohol);

export default router;