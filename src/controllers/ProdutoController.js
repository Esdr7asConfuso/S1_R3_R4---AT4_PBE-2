import { Produto } from "../models/Produto.js";
import produtoRepository from "../respositories/produtoRepository.js";

const produtoController = {

   inserir: async (req, res) => {
    try {

        if (!req.file) {
            return res.status(400).json({ message: 'Arquivo não enviado' });
        }

        const { idCategoria, nome, valor } = req.body || {};

        if (!idCategoria || !nome || !valor) {
            return res.status(400).json({ message: 'Dados incompletos' });
        }

        const vinculoImagem = `/uploads/${req.file.filename}`;

        const produto = Produto.criar({
            idCategoria,
            nome,
            valor,
            caminhoImagem: vinculoImagem
        });

        const result = await produtoRepository.criar(produto);

        res.status(201).json({ result });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Erro no servidor',
            errorMessage: error.message
        });
    }
},

    alterar: async (req, res) => {
        try {

            const id = Number(req.query.id);
            const { idCategoria, nome, valor } = req.body;

            // 👉 se quiser permitir atualizar imagem:
            const caminhoImagem = req.file 
                ? `/uploads/${req.file.filename}` 
                : null;

            const produto = Produto.editar({
                idCategoria,
                nome,
                valor,
                caminhoImagem
            }, id);

            const resultado = await produtoRepository.editar(produto);

            res.status(200).json({ resultado });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: "Erro no servidor",
                errorMessage: error.message
            });
        }
    },

    excluir: async (req, res) => {
        try {

            const id = Number(req.params.id);

            if (!id || id <= 0) {
                return res.status(400).json({ message: 'ID inválido' });
            }

            const result = await produtoRepository.deletar(id);

            res.status(200).json({ result });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro no servidor',
                errorMessage: error.message
            });
        }
    },

    selecionar: async (req, res) => {
        try {

            const result = await produtoRepository.selecionar();

            res.status(200).json({ result });

        } catch (error) {
            console.error(error);
            res.status(500).json({
                message: 'Erro no servidor',
                errorMessage: error.message
            });
        }
    }
};

export default produtoController;