import { Router } from "express";
const routes = Router();
import categoriaRoutes from "./CategoriaRoutes.js";
import produtoRoutes from "./ProdutoRoutes.js";
import clienteRoutes from "./ClienteRoutes.js";
import pedidoRoutes from "./PedidosRoutes.js";

routes.use('/pedidos', pedidoRoutes);
routes.use('/categorias', categoriaRoutes);
routes.use('/produtos', produtoRoutes);
routes.use('/clientes', clienteRoutes)
export default routes;