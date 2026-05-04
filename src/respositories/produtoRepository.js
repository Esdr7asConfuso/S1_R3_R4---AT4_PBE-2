import { connection } from '../configs/Database.js';

const produtoRepository = {

    criar: async (produto) => {
        const sql = `
            INSERT INTO produtos (idCategoria, Nome, valor, caminhoImagem)
            VALUES (?, ?, ?, ?)
        `;

        const values = [
            produto.idCategoria,
            produto.nome,
            produto.valor,
            produto.caminhoImagem
        ];

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    editar: async (produto) => {

        let sql;
        let values;
        if (produto.caminhoImagem) {
            sql = `
                UPDATE produtos 
                SET idCategoria=?, Nome=?, valor=?, caminhoImagem=?
                WHERE idProduto=?
            `;

            values = [
                produto.idCategoria,
                produto.nome,
                produto.valor,
                produto.caminhoImagem,
                produto.id
            ];
        } 
        
        else {
            sql = `
                UPDATE produtos 
                SET idCategoria=?, Nome=?, valor=?
                WHERE idProduto=?
            `;

            values = [
                produto.idCategoria,
                produto.nome,
                produto.valor,
                produto.id
            ];
        }

        const [rows] = await connection.execute(sql, values);
        return rows;
    },

    selecionar: async () => {
        const sql = 'SELECT * FROM produtos;';
        const [rows] = await connection.execute(sql);
        return rows;
    },

    deletar: async (id) => {
        const sql = 'DELETE FROM produtos WHERE idProduto=?;';
        const [rows] = await connection.execute(sql, [id]);
        return rows;
    }
};

export default produtoRepository;