import { connection } from '../configs/Database.js'

const pedidoRepository = {
    criar: async (pedido, itemPed) => {
       
        const conn = await connection.getConnection();
        try {
            conn.beginTransaction();
                //Pedidos
                const sqlPedido = `INSERT INTO pedidos (ClienteId, SubTotal, Status)VALUES (?, ?, ?)`;
                const valuesPedido = [pedido.clienteId, pedido.subTotal, pedido.status];
                const [rowsPedido] = await conn.execute(sqlPedido, valuesPedido);
                
                //Itens Pedidos

               itemPed.forEach(async element=> {
                    console.log(rowsPedido.insertId, element.produtoId, element.quantidade, element.valorItem);
                    
                    const sqlItemPed = `INSERT INTO itenspedidos (PedidoId, produtoId, quantidade, valorItem)VALUES (?, ?, ?, ?);`;
                    const valuesItemPed = [rowsPedido.insertId, element.produtoId, element.quantidade, element.valorItem];
                    await conn.execute(sqlItemPed, valuesItemPed);
                });
 
        conn.commit();
            return {rowsPedido, itemPed};

       } catch (error) {
        conn.rollback();
        throw new Error(error)
        }

        finally{
            conn.release();
        }
    },


    selecionar: async () => {
        const sql = 'SELECT * FROM pedidos AS p JOIN itenspedidos AS ip ON p.id = ip.PedidoId';
        const [rowsPedido] = await connection.execute(sql);
        return rowsPedido;
    },

    deletar: async (id) => {
        const sql = 'DELETE FROM pedidos WHERE id=?';
        const [rows] = await connection.execute(sql, [id]);
        return rows;
    },



    atualizarItem: async (item) => {
        const sql = `
            UPDATE itens_pedido
            SET idProduto = ?, Quantidade = ?, ValorItem = ?
            WHERE id = ?
        `;

        await connection.execute(sql, [
            item.produtoId,
            item.quantidade,
            item.valorItem,
            item.id
        ]);
    },

       buscarItemPeloId: async (id) => {
        const sql = 'SELECT * FROM itens_pedido WHERE id = ?';
        const [rows] = await connection.execute(sql, [id]);

        if (rows.length === 0) {
            throw new Error("Item não encontrado");
        }

        return rows[0];
    },

    editarSubtotal: async (pedidoId, subtotal) => {
        const sql = 'UPDATE pedidos SET subtotal = ? WHERE id = ?';
        await connection.execute(sql, [subtotal, pedidoId]);
    },

    editarStatus: async (pedidoId, status) => {
        const sql = 'UPDATE pedidos SET status = ? WHERE id = ?';
        await connection.execute(sql, [status, pedidoId]);
    },
buscarItensPeloPedido: async (pedidoId) => {
        const sql = 'SELECT * FROM itens_pedido WHERE idPedido = ?';
        const [rows] = await connection.execute(sql, [pedidoId]);
        return rows;
    },
};



export default pedidoRepository;