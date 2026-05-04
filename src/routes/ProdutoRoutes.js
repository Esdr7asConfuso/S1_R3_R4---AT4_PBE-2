import {Router}from "express";
import produtoController from "../controllers/ProdutoController.js";
import upload from '../middlewares/uploadImageMiddlewares.js';
import uploadImage from "../middlewares/uploadImageMiddlewares.js";
const produtoRoutes = Router();

produtoRoutes.post('/', upload,produtoController.inserir)
produtoRoutes.put('/:id', upload, produtoController.alterar)
produtoRoutes.delete('/:id', produtoController.excluir)
produtoRoutes.get('/', produtoController.selecionar)

export default produtoRoutes