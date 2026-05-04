import {Router}from "express";
import pedidoController from "../controllers/pedidoController.js";
const pedidoRoutes = Router();

pedidoRoutes.post('/', pedidoController.criar)
pedidoRoutes.delete('/:id', pedidoController.deletar)
pedidoRoutes.get('/', pedidoController.listar)
pedidoRoutes.get("/", pedidoController.buscarItens);
pedidoRoutes.get("/itens/:id", pedidoController.buscarItemPorId);
pedidoRoutes.put("/:pedidoId/status", pedidoController.editarStatus);

export default pedidoRoutes