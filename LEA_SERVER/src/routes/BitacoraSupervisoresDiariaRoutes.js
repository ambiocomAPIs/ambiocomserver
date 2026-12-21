import express from "express";
import {
    bitacoraGetAllData,
    bitacorareplaceall,
    updateDataById,
    getBitacoraByFechaYTurno,
} from "../controllers/BitacoraSupervisoresDiariaController.js";

const router = express.Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     BitacoraTurno:
 *       type: object
 *       description: >
 *         Encabezado de la bitácora de supervisores para un turno: quién estuvo
 *         a cargo y las cifras de producción de ese turno. Existe un único
 *         registro por combinación de fecha y turno.
 *       properties:
 *         _id: { type: string, example: "66f1a2b3c4d5e6f7a8b9c0d1" }
 *         fecha:
 *           type: string
 *           format: date
 *           description: >
 *             Fecha del turno en formato YYYY-MM-DD, tal como la entrega el
 *             selector de fecha del navegador. Se guarda como texto, no como
 *             fecha, así que las comparaciones son exactas carácter a carácter.
 *           example: "2026-12-08"
 *         turno:
 *           type: string
 *           description: >
 *             Identificador del turno. El front ofrece seis valores fijos y los
 *             envía sin espacios. Se guarda como texto libre: el modelo no
 *             restringe el valor.
 *           enum:
 *             - "TurnoMañana(6:00-14:00)"
 *             - "TurnoTarde(14:00-22:00)"
 *             - "TurnoNoche(22:00-06:00)"
 *             - "TurnoAdministrativo(07:30-17:30)"
 *             - "Turno12Horas(06:00-18:00)"
 *             - "Turno12Horas(18:00-06:00)"
 *           example: "TurnoMañana(6:00-14:00)"
 *         supervisor: { type: string, description: Supervisor a cargo del turno, example: "C. Ramírez" }
 *         op_destileria: { type: string, description: Operario de destilería, example: "L. Gómez" }
 *         op_caldera: { type: string, description: Operario de caldera, example: "A. Torres" }
 *         op_aguas: { type: string, description: Operario de aguas, example: "M. Díaz" }
 *         aux_caldera: { type: string, description: Auxiliar de caldera, example: "R. Peña" }
 *         analista1: { type: string, description: Analista de laboratorio, example: "J. Pérez" }
 *         analista2: { type: string, description: Segundo analista de laboratorio, example: "S. Mora" }
 *         grupoProduccion:
 *           type: integer
 *           nullable: true
 *           enum: [1, 2]
 *           description: >
 *             Esquema de turnos al que pertenece el registro. Lo deduce el front
 *             según el turno elegido: 1 para el esquema de tres turnos de ocho
 *             horas, 2 para el de dos turnos de doce. El turno administrativo
 *             queda en null.
 *           example: 1
 *         metaProduccionDia:
 *           type: number
 *           minimum: 0
 *           description: Meta de producción del día completo. Solo la edita el primer turno.
 *           example: 120000
 *         metaProduccionTurno: { type: number, minimum: 0, description: Meta asignada a este turno, example: 40000 }
 *         produccionTurno: { type: number, minimum: 0, description: Producción real del turno, example: 38500 }
 *         produccionAcumuladaDia:
 *           type: number
 *           minimum: 0
 *           description: Acumulado del día hasta este turno. Lo calcula el front sumando los turnos previos.
 *           example: 38500
 *         porcentajeCumplimientoTurno: { type: number, minimum: 0, description: Cumplimiento del turno en porcentaje, example: 96.25 }
 *         porcentajeCumplimientoDia: { type: number, minimum: 0, description: Cumplimiento acumulado del día en porcentaje, example: 32.08 }
 *         createdAt: { type: string, format: date-time }
 *         updatedAt: { type: string, format: date-time }
 */

/**
 * @openapi
 * /api/bitacora:
 *   get:
 *     tags: [Bitacora]
 *     summary: Lista todos los registros de bitácora
 *     description: >
 *       Devuelve el arreglo completo, sin filtros, sin orden definido y sin
 *       paginación. La colección crece a razón de un documento por turno, así
 *       que conviene usar la búsqueda por fecha y turno en lugar de este
 *       endpoint para consultas puntuales.
 *     responses:
 *       200:
 *         description: Todos los registros.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: "#/components/schemas/BitacoraTurno" }
 *       500:
 *         description: Error consultando.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
router.get("/", bitacoraGetAllData);

/**
 * @openapi
 * /api/bitacora/getbyfechayturno:
 *   get:
 *     tags: [Bitacora]
 *     summary: Busca el registro de una fecha y un turno
 *     description: >
 *       Devuelve un arreglo, aunque por el índice único nunca puede traer más
 *       de un elemento. Si no hay registro para esa combinación responde 404,
 *       no un arreglo vacío. La comparación es textual exacta, así que la fecha
 *       debe ir en el mismo formato con que se guardó.
 *     parameters:
 *       - name: fecha
 *         in: query
 *         required: true
 *         schema: { type: string, format: date }
 *         description: Fecha en formato YYYY-MM-DD.
 *         example: "2026-12-08"
 *       - name: turno
 *         in: query
 *         required: true
 *         schema: { type: string }
 *         description: Identificador del turno, exactamente como lo guarda el front.
 *         example: "TurnoMañana(6:00-14:00)"
 *     responses:
 *       200:
 *         description: Registro encontrado, dentro de un arreglo de un elemento.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: "#/components/schemas/BitacoraTurno" }
 *       400:
 *         description: Falta `fecha` o falta `turno`.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 *       404:
 *         description: No hay registro para esa fecha y turno.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 *       500:
 *         description: Error consultando.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
router.get("/getbyfechayturno", getBitacoraByFechaYTurno);

/**
 * @openapi
 * /api/bitacora/bitacorareplaceall:
 *   post:
 *     tags: [Bitacora]
 *     summary: Guarda el turno, creándolo o actualizándolo
 *     description: >
 *       Pese al nombre, no reemplaza toda la colección: guarda un solo turno.
 *       Busca el registro por fecha y turno; si existe lo actualiza, si no lo
 *       crea. Por eso el front usa este mismo endpoint tanto para el primer
 *       guardado como para los siguientes, sin preguntar antes si ya existe.
 *       Responde 200 en ambos casos, nunca 201.
 *     requestBody:
 *       required: true
 *       description: >
 *         El cuerpo es un arreglo, pero solo se procesa su primer elemento; los
 *         demás se ignoran en silencio. Los campos enviados se escriben sobre el
 *         registro y los omitidos conservan su valor anterior.
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             minItems: 1
 *             items:
 *               allOf:
 *                 - type: object
 *                   required: [fecha, turno]
 *                 - $ref: "#/components/schemas/BitacoraTurno"
 *           example:
 *             - fecha: "2026-12-08"
 *               turno: "TurnoMañana(6:00-14:00)"
 *               supervisor: "C. Ramírez"
 *               op_destileria: "L. Gómez"
 *               op_caldera: "A. Torres"
 *               op_aguas: "M. Díaz"
 *               aux_caldera: "R. Peña"
 *               analista1: "J. Pérez"
 *               analista2: "S. Mora"
 *               grupoProduccion: 1
 *               metaProduccionDia: 120000
 *               metaProduccionTurno: 40000
 *               produccionTurno: 38500
 *               produccionAcumuladaDia: 38500
 *               porcentajeCumplimientoTurno: 96.25
 *               porcentajeCumplimientoDia: 32.08
 *     responses:
 *       200:
 *         description: Registro guardado. Devuelve el documento ya grabado.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/BitacoraTurno" }
 *       400:
 *         description: El cuerpo no es un arreglo, viene vacío, o falta `fecha` o `turno` en el primer elemento.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 *       500:
 *         description: Error guardando.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
router.post("/bitacorareplaceall", bitacorareplaceall);

/**
 * @openapi
 * /api/bitacora/{id}:
 *   put:
 *     tags: [Bitacora]
 *     summary: Actualiza un registro por id
 *     description: >
 *       Actualización parcial pese a ser PUT: solo se escriben los campos
 *       presentes en el cuerpo. Cambiar `fecha` o `turno` a una combinación que
 *       ya exista falla por el índice único.
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: { type: string }
 *         description: ObjectId de Mongo del registro.
 *         example: "66f1a2b3c4d5e6f7a8b9c0d1"
 *     requestBody:
 *       required: true
 *       description: Todos los campos son opcionales; envía solo los que cambian.
 *       content:
 *         application/json:
 *           schema: { $ref: "#/components/schemas/BitacoraTurno" }
 *           example:
 *             produccionTurno: 39200
 *             porcentajeCumplimientoTurno: 98.0
 *     responses:
 *       200:
 *         description: Registro actualizado. Devuelve el documento ya modificado.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/BitacoraTurno" }
 *       400:
 *         description: Id inválido, o los datos no pasan la validación del modelo.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 *       404:
 *         description: No existe un registro con ese id.
 *         content:
 *           application/json:
 *             schema: { $ref: "#/components/schemas/Error" }
 */
router.put("/:id", updateDataById);


export default router;
